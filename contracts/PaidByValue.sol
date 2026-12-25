// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;
import {FHE, euint64, euint8, ebool, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {CoprocessorConfig} from "@fhevm/solidity/lib/Impl.sol";
import {IERC7984} from "@openzeppelin/confidential-contracts/interfaces/IERC7984.sol";

abstract contract Settlement {
    IERC7984 public constant TOKEN = IERC7984(0xbD875FBC6048461f703691793049Da082CeF9e78);
    address public immutable buyer;
    address public immutable reviewer;

    constructor(address b, address r) {
        require(block.chainid == 97 && b != address(0) && r != address(0) && b != r && address(TOKEN).code.length > 0);
        buyer = b;
        reviewer = r;
        FHE.setCoprocessor(
            CoprocessorConfig(
                0x9Adac873Ae2f737AF011f0778305Cff0B220ac36,
                0x24f6bBCd97E2FE90E43cb9C32B89A9828d8Ece08,
                0x1F7CAD0c05fDED5F988683AdfDB4F242b310cdcB
            )
        );
    }
    bool private entered;
    modifier buyerOnly() {
        require(msg.sender == buyer && !entered);
        entered = true;
        _;
        entered = false;
    }

    function _input(externalEuint64 h, bytes calldata proof) internal virtual returns (euint64) {
        require(proof.length > 0);
        return FHE.fromExternal(h, proof);
    }

    function _receive(address vendor, euint64 requested, euint64 remaining)
        internal
        returns (euint64 received, ebool valid)
    {
        require(TOKEN.isOperator(buyer, address(this)));
        euint64 cap = FHE.select(FHE.le(requested, remaining), requested, remaining);
        FHE.allowTransient(cap, address(TOKEN));
        euint64 actual = TOKEN.confidentialTransferFrom(buyer, vendor, cap);
        require(FHE.isInitialized(actual) && FHE.isAllowed(actual, address(this)));
        valid = FHE.le(actual, cap);
        received = FHE.select(valid, actual, FHE.asEuint64(0));
    }
}

contract OneReceipt is Settlement {
    address public immutable vendor;
    ebool public positive;

    constructor(address b, address r, address v) Settlement(b, r) {
        require(v != b && v != r && v != address(0));
        vendor = v;
    }

    function check(externalEuint64 h, bytes calldata proof) external buyerOnly {
        require(!FHE.isInitialized(positive));
        (euint64 actual, ebool valid) = _receive(vendor, _input(h, proof), FHE.asEuint64(1_000_000));
        positive = FHE.and(valid, FHE.gt(actual, 0));
        FHE.allowThis(positive);
        FHE.allow(positive, reviewer);
    }
}

struct Roster {
    address reviewer;
    uint48 lockAt;
    address[10] vendors;
    bytes32[10] refs;
    uint48[10] dueAt;
}

contract PaidByValue is Settlement {
    enum Phase {
        Enroll,
        Locked,
        Paying,
        Closing,
        Finalized
    }

    struct Invoice {
        euint64 due;
        euint64 paid;
        ebool valid;
        bool agreed;
        bool disputed;
    }

    struct Total {
        euint64 due;
        euint64 paid;
        euint64 count;
        ebool valid;
    }
    Phase public phase;
    uint48 public immutable lastDue;
    uint48 public immutable lockAt;
    bytes32 public immutable rosterHash;
    address[10] public vendors;
    bytes32[10] public refs;
    uint48[10] public dueAt;
    Invoice[10] internal invoices;
    mapping(address => euint64) internal supplierDue;
    mapping(uint8 => Total) internal totals;
    mapping(bytes32 => bool) public used;
    uint8 public closeIndex;
    euint8 public decision;
    event Registered(uint8 indexed slot, bytes32 indexed ref, bytes32 handle);
    event Agreed(uint8 indexed slot, bytes32 indexed ref);
    event Received(uint8 indexed slot, bytes32 indexed nonce);
    event Step(Phase indexed phase, uint8 next);
    event Completed(bytes32 indexed handle);

    constructor(address b, Roster memory a) Settlement(b, a.reviewer) {
        require(a.lockAt > block.timestamp);
        uint48 maxDue;
        for (uint8 i = 0; i < 10; ++i) {
            address v = a.vendors[i];
            require(v != address(0) && v != buyer && v != reviewer && a.dueAt[i] > a.lockAt && a.refs[i] != 0);
            uint8 n = 1;
            for (uint8 j = 0; j < i; ++j) {
                require(a.refs[j] != a.refs[i]);
                if (a.vendors[j] == v) n++;
            }
            require(n <= 4);
            if (a.dueAt[i] > maxDue) maxDue = a.dueAt[i];
        }
        lastDue = maxDue;
        lockAt = a.lockAt;
        vendors = a.vendors;
        refs = a.refs;
        dueAt = a.dueAt;
        rosterHash = keccak256(abi.encode(b, a, address(TOKEN)));
    }

    function register(uint8 i, externalEuint64 h, bytes calldata proof) external {
        Invoice storage s = invoices[i];
        require(block.timestamp < lockAt && msg.sender == vendors[i] && !FHE.isInitialized(s.due));
        s.due = _input(h, proof);
        FHE.allowThis(s.due);
        emit Registered(i, refs[i], euint64.unwrap(s.due));
    }

    function agree(uint8 i, bytes32 handle, externalEuint64 h, bytes calldata proof) external buyerOnly {
        Invoice storage s = invoices[i];
        require(block.timestamp < lockAt && FHE.isInitialized(s.due) && !s.agreed && euint64.unwrap(s.due) == handle);
        ebool equal = FHE.eq(s.due, _input(h, proof));
        s.valid = FHE.and(equal, FHE.and(FHE.gt(s.due, 0), FHE.le(s.due, uint64(1e12))));
        s.paid = FHE.asEuint64(0);
        s.due = FHE.select(s.valid, s.due, s.paid);
        s.agreed = true;
        FHE.allowThis(s.due);
        FHE.allowThis(s.paid);
        FHE.allowThis(s.valid);
        emit Agreed(i, refs[i]);
    }

    function dispute(uint8 i) external {
        require(
            (msg.sender == vendors[i] || msg.sender == buyer) && block.timestamp <= dueAt[i] && !invoices[i].disputed
        );
        invoices[i].disputed = true;
    }

    function lock() external {
        require(phase == Phase.Enroll && block.timestamp >= lockAt);
        phase = Phase.Locked;
        emit Step(phase, 0);
    }

    function open() external {
        require(phase == Phase.Locked);
        phase = Phase.Paying;
        emit Step(phase, 0);
    }

    function pay(uint8 i, bytes32 nonce, externalEuint64 h, bytes calldata proof) external buyerOnly {
        Invoice storage s = invoices[i];
        require(
            phase == Phase.Paying && s.agreed && !s.disputed && block.timestamp <= dueAt[i] && nonce != 0
                && !used[nonce]
        );
        used[nonce] = true;
        (euint64 actual, ebool ok) = _receive(vendors[i], _input(h, proof), FHE.sub(s.due, s.paid));
        s.valid = FHE.and(s.valid, ok);
        s.paid = FHE.add(s.paid, actual);
        FHE.allowThis(s.valid);
        FHE.allowThis(s.paid);
        emit Received(i, nonce);
    }

    function advance(uint8 expected) external {
        require(
            (phase == Phase.Paying || phase == Phase.Closing) && block.timestamp > lastDue && closeIndex == expected
        );
        phase = Phase.Closing;
        if (expected < 10) {
            Invoice storage s = invoices[expected];
            address v = vendors[expected];
            if (!s.agreed) {
                s.due = FHE.asEuint64(0);
                s.paid = FHE.asEuint64(0);
                s.valid = FHE.asEbool(false);
            }
            euint64 previous = supplierDue[v];
            supplierDue[v] = FHE.isInitialized(previous) ? FHE.add(previous, s.due) : s.due;
            FHE.allowThis(supplierDue[v]);
            _save(
                expected + 10, Total(s.due, s.paid, FHE.asEuint64(FHE.eq(s.due, s.paid)), FHE.and(s.valid, !s.disputed))
            );
        } else if (expected < 19) {
            uint8 index = 19 - expected;
            Total storage a = totals[2 * index];
            Total storage b = totals[2 * index + 1];
            require(FHE.isInitialized(a.due) && FHE.isInitialized(b.due));
            _save(
                index,
                Total(
                    FHE.add(a.due, b.due), FHE.add(a.paid, b.paid), FHE.add(a.count, b.count), FHE.and(a.valid, b.valid)
                )
            );
        } else if (expected < 29) {
            Total storage root = totals[1];
            root.valid = FHE.and(root.valid, FHE.le(FHE.mul(supplierDue[vendors[expected - 19]], uint64(2)), root.due));
            FHE.allowThis(root.valid);
        } else {
            Total storage root = totals[1];
            ebool meets =
                FHE.and(
                FHE.ge(root.count, uint64(9)), FHE.ge(FHE.mul(root.paid, uint64(10)), FHE.mul(root.due, uint64(9)))
            );
            decision = FHE.select(root.valid, FHE.select(meets, FHE.asEuint8(2), FHE.asEuint8(1)), FHE.asEuint8(0));
            FHE.allowThis(decision);
            FHE.allow(decision, reviewer);
            phase = Phase.Finalized;
            emit Completed(euint8.unwrap(decision));
        }
        emit Step(phase, ++closeIndex);
    }

    function _save(uint8 k, Total memory x) private {
        require(!FHE.isInitialized(totals[k].due));
        totals[k] = x;
        FHE.allowThis(x.due);
        FHE.allowThis(x.paid);
        FHE.allowThis(x.count);
        FHE.allowThis(x.valid);
    }
}

contract RoundRegistry {
    mapping(address => uint48) public through;
    mapping(address => mapping(bytes32 => bool)) public registered;
    event Created(address indexed buyer, address indexed book, bytes32 indexed roster);

    function create(Roster calldata r) external returns (address) {
        require(through[msg.sender] < block.timestamp);
        for (uint8 i = 0; i < 10; i++) {
            require(!registered[msg.sender][r.refs[i]]);
            registered[msg.sender][r.refs[i]] = true;
        }
        PaidByValue book = new PaidByValue(msg.sender, r);
        through[msg.sender] = book.lastDue();
        emit Created(msg.sender, address(book), book.rosterHash());
        return address(book);
    }
}
