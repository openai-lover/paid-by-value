// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;
import {Test} from "forge-std/src/Test.sol";
import {PaidByValue, OneReceipt, Roster, RoundRegistry} from "../contracts/PaidByValue.sol";
import {FHE, euint64, ebool, euint8, externalEuint64} from "@fhevm/solidity/lib/FHE.sol";
import {IERC7984ERC20Wrapper} from "@openzeppelin/confidential-contracts/interfaces/IERC7984ERC20Wrapper.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

// Override only the proof boundary for synthetic inputs. These subclasses are never deployed publicly.
contract ReceiptFixture is OneReceipt {
    constructor(address b, address r, address v) OneReceipt(b, r, v) {}

    function _input(externalEuint64, bytes calldata raw) internal override returns (euint64) {
        return FHE.asEuint64(abi.decode(raw, (uint64)));
    }

    function access(address who) external view returns (bool) {
        return FHE.isAllowed(positive, who);
    }
}

contract BookFixture is PaidByValue {
    constructor(address b, Roster memory a) PaidByValue(b, a) {}

    function _input(externalEuint64, bytes calldata raw) internal override returns (euint64) {
        return FHE.asEuint64(abi.decode(raw, (uint64)));
    }

    function handle(uint8 index) external view returns (bytes32) {
        return euint64.unwrap(invoices[index].due);
    }

    function access(address who) external view returns (bool, bool) {
        return (FHE.isAllowed(decision, who), FHE.isAllowed(totals[1].paid, who));
    }
}

contract PaidTest is Test {
    address constant reviewer = address(0x411700);
    address constant outsider = address(0x411701);
    address constant vendor = address(0x411702);
    IERC7984ERC20Wrapper constant token = IERC7984ERC20Wrapper(0xbD875FBC6048461f703691793049Da082CeF9e78);
    IERC20 constant usdc = IERC20(0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC);
    externalEuint64 constant EMPTY = externalEuint64.wrap(0);

    function setUp() external {
        require(block.chainid == 97);
        deal(address(usdc), address(this), 10_000_000);
        require(usdc.approve(address(token), 10_000_000));
        token.wrap(address(this), 10_000_000);
        require(usdc.balanceOf(address(this)) == 0);
    }

    function _single(uint64 ask) internal {
        ReceiptFixture r = new ReceiptFixture(address(this), reviewer, vendor);
        token.setOperator(address(r), uint48(block.timestamp + 120));
        require(token.isOperator(address(this), address(r)));
        r.check(EMPTY, abi.encode(ask));
        assertTrue(r.access(reviewer));
        assertFalse(r.access(outsider));
        assertTrue(r.access(address(r)));
        emit log_named_bytes32("Positive? Encrypted flag only", ebool.unwrap(r.positive()));
        token.setOperator(address(r), 0);
        assertFalse(token.isOperator(address(this), address(r)));
    }

    function test_fundedRequest() external {
        _single(125);
    }

    function test_zeroRequest() external {
        _single(0);
    }

    function test_notOperator() external {
        ReceiptFixture r = new ReceiptFixture(address(this), reviewer, vendor);
        vm.expectRevert();
        r.check(EMPTY, abi.encode(1));
        token.setOperator(address(r), uint48(block.timestamp + 1));
        vm.warp(block.timestamp + 2);
        vm.expectRevert();
        r.check(EMPTY, abi.encode(1));
    }

    function test_emptyProofRejected() external {
        OneReceipt r = new OneReceipt(address(this), reviewer, vendor);
        token.setOperator(address(r), uint48(block.timestamp + 120));
        vm.expectRevert();
        r.check(EMPTY, "");
    }

    function roster() internal view returns (Roster memory a) {
        a.lockAt = uint48(block.timestamp + 10);
        a.reviewer = reviewer;
        for (uint8 i = 0; i < 10; ++i) {
            a.vendors[i] = address(uint160(vendor) + i % 3);
            a.refs[i] = bytes32(uint256(i) + 1);
            a.dueAt[i] = a.lockAt + 100;
        }
    }

    function test_roster() external {
        RoundRegistry registry = new RoundRegistry();
        Roster memory a = roster();
        registry.create(a);
        vm.expectRevert();
        registry.create(a);
    }

    function test_fullRound() external {
        Roster memory a = roster();
        BookFixture book = new BookFixture(address(this), a);
        for (uint8 i = 0; i < 10; ++i) {
            bytes memory amt = abi.encode(115 + i);
            vm.prank(a.vendors[i]);
            book.register(i, EMPTY, amt);
            book.agree(i, book.handle(i), EMPTY, amt);
        }
        vm.warp(a.lockAt);
        book.lock();
        book.open();
        token.setOperator(address(book), uint48(block.timestamp + 110));
        vm.warp(a.dueAt[0] - 1);
        vm.expectRevert();
        book.advance(0);
        vm.warp(a.dueAt[0]);
        for (uint8 i = 0; i < 10; ++i) {
            book.pay(i, a.refs[i], EMPTY, abi.encode(115 + i));
        }
        vm.expectRevert();
        book.pay(0, a.refs[0], EMPTY, abi.encode(1));
        token.setOperator(address(book), 0);
        vm.expectRevert();
        book.advance(0);
        vm.warp(a.dueAt[0] + 1);
        vm.expectRevert();
        book.pay(0, bytes32(uint256(11)), EMPTY, abi.encode(1));
        vm.expectRevert();
        book.advance(1);
        for (uint8 j = 0; j < 30; ++j) {
            assertEq(book.closeIndex(), j);
            if (j > 0) {
                vm.expectRevert();
                book.advance(j - 1);
            }
            book.advance(j);
        }
        vm.expectRevert();
        book.advance(29);
        (bool allowed, bool seesTotal) = book.access(reviewer);
        assertTrue(allowed);
        assertFalse(seesTotal);
        (bool third, bool thirdTotal) = book.access(outsider);
        assertFalse(third);
        assertFalse(thirdTotal);
        assertEq(uint8(book.phase()), 4);
        emit log_named_bytes32("Final encrypted handle", euint8.unwrap(book.decision()));
        emit log_named_address("Book fixture", address(book));
        emit log_named_address("Designated reviewer", reviewer);
        emit log_named_address("Unrelated wallet", outsider);
    }
}

interface ACL {
    function isAllowed(bytes32 handle, address account) external view returns (bool);
}

contract InputsTest is Test {
    address constant buyer = address(0x41aa001);
    address constant reviewer = address(0x411700);
    address constant outsider = address(0x411701);
    address constant vendor = address(0x411702);
    address constant target = 0x85a1a12ebd8F7D4039034885Fc0B507FC0d47FC1;
    ACL constant acl = ACL(0x9Adac873Ae2f737AF011f0778305Cff0B220ac36);
    IERC7984ERC20Wrapper constant token = IERC7984ERC20Wrapper(0xbD875FBC6048461f703691793049Da082CeF9e78);
    IERC20 constant usdc = IERC20(0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC);

    struct Bundle {
        externalEuint64[] handles;
        bytes proof;
    }

    function _fund() internal {
        require(block.chainid == 97);
        deal(address(usdc), buyer, 10_000_000);
        vm.startPrank(buyer);
        require(usdc.approve(address(token), 10_000_000));
        token.wrap(buyer, 10_000_000);
        token.setOperator(target, uint48(block.timestamp + 180));
        vm.stopPrank();
    }

    function test_sdkReceipt() external {
        string memory data = vm.readFile("fixtures/challenge.json");
        bytes memory proof = vm.parseJsonBytes(data, ".inputProof");
        externalEuint64 h = externalEuint64.wrap(vm.parseJsonBytes32(data, ".handle"));
        vm.prank(buyer);
        OneReceipt r = new OneReceipt(buyer, reviewer, vendor);
        require(address(r) == target);
        _fund();
        vm.prank(buyer);
        r.check(h, proof);
        bytes32 flag = ebool.unwrap(r.positive());
        assertTrue(acl.isAllowed(flag, reviewer));
        assertFalse(acl.isAllowed(flag, outsider));
        assertTrue(acl.isAllowed(flag, target));
        vm.prank(buyer);
        token.setOperator(target, 0);
        assertFalse(token.isOperator(buyer, target));
    }

    function test_sdkRound() external {
        Bundle[] memory b = abi.decode(vm.parseJsonBytes(vm.readFile("fixtures/round.json"), ".vectors"), (Bundle[]));
        Roster memory a;
        a.lockAt = uint48(block.timestamp + 10);
        a.reviewer = reviewer;
        for (uint8 i = 0; i < 10; ++i) {
            a.vendors[i] = address(uint160(vendor) + i % 3);
            a.refs[i] = bytes32(uint256(i) + 1);
            a.dueAt[i] = a.lockAt + 100;
        }
        vm.prank(buyer);
        PaidByValue book = new PaidByValue(buyer, a);
        assertEq(address(book), target);
        _fund();
        for (uint8 i = 0; i < 10; ++i) {
            Bundle memory v = b[1 + i % 3];
            vm.prank(a.vendors[i]);
            book.register(i, v.handles[i / 3], v.proof);
            vm.prank(buyer);
            book.agree(i, externalEuint64.unwrap(v.handles[i / 3]), b[0].handles[i], b[0].proof);
        }
        vm.warp(a.lockAt);
        book.lock();
        book.open();
        for (uint8 i = 0; i < 10; ++i) {
            vm.prank(buyer);
            book.pay(i, a.refs[i], b[0].handles[10 + i], b[0].proof);
        }
        vm.prank(buyer);
        token.setOperator(target, 0);
        assertFalse(token.isOperator(buyer, target));
        vm.warp(a.dueAt[0] + 1);
        for (uint8 j = 0; j < 30; ++j) {
            book.advance(j);
        }
        bytes32 result = euint8.unwrap(book.decision());
        assertTrue(acl.isAllowed(result, reviewer));
        assertFalse(acl.isAllowed(result, outsider));
        assertTrue(acl.isAllowed(result, target));
        emit log_named_bytes32("SDK round final handle", result);
        emit log_named_address("Contract", target);
        emit log_named_address("Designated reviewer", reviewer);
        emit log_named_address("Unrelated wallet", outsider);
    }
}
