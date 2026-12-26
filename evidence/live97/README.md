# A ten-invoice round on BSC testnet

[PaidByValue](https://testnet.bscscan.com/address/0x4E8222455607653ffAca8deDdA8b8a8379cb33e1) · [RoundRegistry](https://testnet.bscscan.com/address/0xb00418B0b3Dd0471908d15E5B08e3199B9ae4AA6) · [Final event](https://testnet.bscscan.com/tx/0x16d389de006c81b099dcd816be6b00997468fc9d815bd131d9477bc926c04663) · [Public record](round.json)

In this round three synthetic vendors registered ten encrypted invoices. The buyer agreed to all ten and left invoice four unpaid. Nine calls emitted Received. Each had one matching ConfidentialTransfer. We checked that the temporary operator permission was off again. The public book reached step 30 and produced a decision handle. The book and reviewer had access. Three vendor addresses did not.

The synthetic buyer used an SDK permit limited to the test token and read nine encrypted transfer amounts. They sum to **900 test units**, with a denominator of 1,000. The designated reviewer used a separate signed SDK read and recovered decision 2. These signed reads are operator observations. A third party can check the receipts, handles and permissions but cannot reproduce the private reads from this report. No credentials, permits or signatures are bundled. A [second public testnet round](../live97-899/README.md) subsequently covered 899.

The table covers 68 transactions including issuance and wrapping of test tokens. It excludes the faucet and three gas distributions. All references are random, and no real invoices or mainnet assets were involved. The browser checks the contract, roster and current phase against a fresh block. It does not request a signature. A read-only receipt check is available with `node scripts/check-live97.mjs` after installing dependencies.

| # | Operation | Block | Explorer |
|---:|---|---:|---|
| 1 | deploy registry | 150671819 | [0x01d87805cda7…](https://testnet.bscscan.com/tx/0x01d87805cda77bb539d23230387d26fdae2e0fad2bb78da922eb384570691024) |
| 2 | create book | 150671882 | [0x5049a8def5ec…](https://testnet.bscscan.com/tx/0x5049a8def5ece2fdbfc65212d580f90f6fa48c74e951632a1434d84423f067ac) |
| 3 | register | 150672065 | [0xf926b2acc98f…](https://testnet.bscscan.com/tx/0xf926b2acc98fbc02a9b455bd52dc56dc9b966a5d207c566c03ff59ec095dea0f) |
| 4 | agree | 150672069 | [0x2073b3747f61…](https://testnet.bscscan.com/tx/0x2073b3747f610f81ae75ef27f499049b222f4fa70999cba5a15509881a22dc24) |
| 5 | register | 150672074 | [0xfc1207a92f74…](https://testnet.bscscan.com/tx/0xfc1207a92f74733e269abf306fc86d50c531300c4803a355492cfaf85cf393a9) |
| 6 | agree | 150672080 | [0x5a7c67563334…](https://testnet.bscscan.com/tx/0x5a7c6756333403c9708316728db90a6d978efcc0880c2158f9836682740f9264) |
| 7 | register | 150672084 | [0xe5eab84db7f8…](https://testnet.bscscan.com/tx/0xe5eab84db7f897283650058c6ba74efc5b87ac7b55059d15a631b69beedc91ea) |
| 8 | agree | 150672089 | [0x635af54d34ae…](https://testnet.bscscan.com/tx/0x635af54d34ae2c7060e0511075a23d9de557466d1f23f31ba9e5392dde7c48fc) |
| 9 | register | 150672094 | [0x98bb67e1c93c…](https://testnet.bscscan.com/tx/0x98bb67e1c93c15ad2b60442a15ecf21e77061830d35bb3aff3555429e0f87523) |
| 10 | agree | 150672099 | [0xfb113ef074d2…](https://testnet.bscscan.com/tx/0xfb113ef074d2b1d854702839be31dc0561afda345b06ec3a9a4021bc875a87b5) |
| 11 | register | 150672103 | [0x058a649144b4…](https://testnet.bscscan.com/tx/0x058a649144b4b20d729af81fbc71519b51d2e678c03483cb5e0205c655dbfa95) |
| 12 | agree | 150672108 | [0x1682d8731ac4…](https://testnet.bscscan.com/tx/0x1682d8731ac407ebeb3836ed9dc664dcd7764e62b809588d691578e0735a068b) |
| 13 | register | 150672113 | [0x9c9d691e950f…](https://testnet.bscscan.com/tx/0x9c9d691e950f5f97b5c75cc5077cd36859a4a956aa6c731f828dc73aa6cfe0be) |
| 14 | agree | 150672117 | [0xa3a449c7e386…](https://testnet.bscscan.com/tx/0xa3a449c7e3867c05b4566d56b8e030d47d0a7dc0bf8f9dbafe943673399d146f) |
| 15 | register | 150672122 | [0x890ee7404d24…](https://testnet.bscscan.com/tx/0x890ee7404d244437d839ddc6b52c8a0c43f6f78ec81f4fbd3af37bd28fdb8004) |
| 16 | agree | 150672127 | [0x42a3be169a8c…](https://testnet.bscscan.com/tx/0x42a3be169a8cac016ca098f2119217645c08e6857ab4185297c37f06d08335e4) |
| 17 | register | 150672132 | [0x26c214f2264e…](https://testnet.bscscan.com/tx/0x26c214f2264eef8e9d47097eea177e364bd19c3fd6cdc5cc4a8ae283313a7ff8) |
| 18 | agree | 150672136 | [0x62c533e6b3ba…](https://testnet.bscscan.com/tx/0x62c533e6b3ba7a9ffc55cbfca8072e16ddeed3aaba64aacde50b8bcd302c91b1) |
| 19 | register | 150672141 | [0x858d874d581b…](https://testnet.bscscan.com/tx/0x858d874d581ba25b13cc57322a5323b40531d09c8df9d61679e923f5602175a4) |
| 20 | agree | 150672146 | [0xeba6be3290b9…](https://testnet.bscscan.com/tx/0xeba6be3290b978017aba9bbe69b51ffaaa6e0ccb258bd9d4ff289384b3944a2c) |
| 21 | register | 150672151 | [0x3dc9d0e7ddde…](https://testnet.bscscan.com/tx/0x3dc9d0e7ddde549ec09350010477aa11b29775687db363d5fb424bf98885666c) |
| 22 | agree | 150672155 | [0x26bbd80ae883…](https://testnet.bscscan.com/tx/0x26bbd80ae883f86ac041125979f4754ca6494b1ff0eaf95051feac6a8f3ebc94) |
| 23 | mint | 150672201 | [0x389647c0d630…](https://testnet.bscscan.com/tx/0x389647c0d630a1a661bb7d62c9f82428b24e6147d399a61ec1df463e62df2c4d) |
| 24 | approve | 150672207 | [0xd1920ea8faf2…](https://testnet.bscscan.com/tx/0xd1920ea8faf2966d57993f127f753b61c917b2c72cdd2df487acb6d635e5a53a) |
| 25 | wrap | 150672212 | [0x69cda631316a…](https://testnet.bscscan.com/tx/0x69cda631316a103d2608b80a0bb15ccf59a52da21062f43df1010f175d721044) |
| 26 | lock | 150673330 | [0x9ae818dbf11c…](https://testnet.bscscan.com/tx/0x9ae818dbf11c88ffb963a653879621f5b290c99b34196e9aa9459cdbad1dbc4c) |
| 27 | open | 150673335 | [0x507bf7b9fbc2…](https://testnet.bscscan.com/tx/0x507bf7b9fbc29f721487e73a37ea855c96e77d4223c29b8c5494e04c51b6ba21) |
| 28 | grant | 150673341 | [0xd71c1e3cd56a…](https://testnet.bscscan.com/tx/0xd71c1e3cd56ae99b72105657ebadb6285847ec250556a6fd168edeea31e7e25b) |
| 29 | pay | 150673343 | [0xdf1e10100b7f…](https://testnet.bscscan.com/tx/0xdf1e10100b7fd4d175a7b460843e26ec7fd6e702ae45793004303856489a4f3e) |
| 30 | pay | 150673345 | [0x7d0ce33cacac…](https://testnet.bscscan.com/tx/0x7d0ce33cacac786c928b4ddc1a0e6a8fda8035ce49b7af8bb12fa50c9d17481a) |
| 31 | pay | 150673347 | [0xbeb41571503a…](https://testnet.bscscan.com/tx/0xbeb41571503af9a31adab6660026d98cf9f3f56c3d486d18644e66e69261c1f2) |
| 32 | pay | 150673349 | [0x4cf623d65ac8…](https://testnet.bscscan.com/tx/0x4cf623d65ac825abdad691e0d0fc62dc4f6ab855bb69f0a2f8e7751968b479fd) |
| 33 | pay | 150673351 | [0xc8f539d6b809…](https://testnet.bscscan.com/tx/0xc8f539d6b80941fb99249a91b13104beb42ae818b749b5071410cece98719c1c) |
| 34 | pay | 150673354 | [0xa568197323f0…](https://testnet.bscscan.com/tx/0xa568197323f0d83840975c41ad13ae92cbdac16060004ef86680084119299ebc) |
| 35 | pay | 150673357 | [0x61f826663f25…](https://testnet.bscscan.com/tx/0x61f826663f25fcf4a1d0e275183ad47ae346fb64f79f422517385b7ca84b11f0) |
| 36 | pay | 150673360 | [0x17bee2d62364…](https://testnet.bscscan.com/tx/0x17bee2d62364054cb973e8d9286c2e4a3fb10ce110dfdbfdb412b2e3853f646c) |
| 37 | pay | 150673362 | [0xa71f518589d1…](https://testnet.bscscan.com/tx/0xa71f518589d15fb9505f4cf802bcd77cad68ca682e9ddb8142912ed18a28592c) |
| 38 | revoke | 150673364 | [0xa38cb9405cf1…](https://testnet.bscscan.com/tx/0xa38cb9405cf1e27219ed72026e3b2b4b17ebeb534d34c06aa3449de410d939f0) |
| 39 | advance | 150673732 | [0xfcc27f4e7245…](https://testnet.bscscan.com/tx/0xfcc27f4e7245f898316be187ccba20ab66e43280636645648d3f0e355038a998) |
| 40 | advance | 150673739 | [0x59c4eac2b985…](https://testnet.bscscan.com/tx/0x59c4eac2b9856fa5bbe445834c4efbff7d11136dbfc84cc7db5b75d5ee08a886) |
| 41 | advance | 150673745 | [0x9f0ed3bdf387…](https://testnet.bscscan.com/tx/0x9f0ed3bdf3873e3d9b92cb7cdeb5c1efcd3465fb42c36302db4a5cb8c7ed9d73) |
| 42 | advance | 150673750 | [0x55c088180961…](https://testnet.bscscan.com/tx/0x55c08818096140d7e1c57b1c8e1b661aeceb9a367ff0690c2fb3af2f84378e87) |
| 43 | advance | 150673755 | [0x1b29fa4ecff7…](https://testnet.bscscan.com/tx/0x1b29fa4ecff7fe8295cd38b0bba184238dcd8059d978c16de973f41bf9d6dd95) |
| 44 | advance | 150673761 | [0x35587d5848d7…](https://testnet.bscscan.com/tx/0x35587d5848d79d4d53efc90728760f23f13299a9ba302544147f105ba22996c4) |
| 45 | advance | 150673766 | [0x3e39d8393c54…](https://testnet.bscscan.com/tx/0x3e39d8393c5482ab9b4807190267f2e5850f456781d4caccf83c8adc71e0c147) |
| 46 | advance | 150673772 | [0xa3bcf1f6a99e…](https://testnet.bscscan.com/tx/0xa3bcf1f6a99e77fe462a9c43c00c278c9114f438328d8461159384bfa8dbe243) |
| 47 | advance | 150673777 | [0x15adbd76a149…](https://testnet.bscscan.com/tx/0x15adbd76a149f489de59d058b14596e7e808fa6cf321441b9008fcaa10ca7ba7) |
| 48 | advance | 150673782 | [0xe8b9c5908d38…](https://testnet.bscscan.com/tx/0xe8b9c5908d389459834f24c2c6696f83f41880f006e349e71dc77f95aaf249fd) |
| 49 | advance | 150673788 | [0x98781fc63085…](https://testnet.bscscan.com/tx/0x98781fc630852e14c4305ed686b51db4a6c8b8ec0dfdd6d63125a88419be4b5a) |
| 50 | advance | 150673793 | [0xdafae150fe0d…](https://testnet.bscscan.com/tx/0xdafae150fe0d32c132c38765df689efbd4b514b658af16f9f5127b85f0701ad5) |
| 51 | advance | 150673798 | [0xe3e03014efc7…](https://testnet.bscscan.com/tx/0xe3e03014efc7114ee7581a098187676865c3ac6e82e0d95783568d7699a2f38f) |
| 52 | advance | 150673803 | [0x9db819da1729…](https://testnet.bscscan.com/tx/0x9db819da1729a08835b8b6867bfced18d66f544cc2ce08a0ecbdf2d4ae8342bf) |
| 53 | advance | 150673809 | [0x3fe9bbc65c66…](https://testnet.bscscan.com/tx/0x3fe9bbc65c667154128d48c7cad400cccda460c4d10e2d3e3fe8e7d7c0ef635e) |
| 54 | advance | 150673814 | [0x6c7d4b9e4114…](https://testnet.bscscan.com/tx/0x6c7d4b9e4114db0060178755dd241f0038fab7ed03258ad682415ede7b79a8f5) |
| 55 | advance | 150673820 | [0x07bbf639241d…](https://testnet.bscscan.com/tx/0x07bbf639241d397c22763418bb9c5f13afc9e4f2685c4ec0435c1750d1001be8) |
| 56 | advance | 150673825 | [0x25886750e279…](https://testnet.bscscan.com/tx/0x25886750e279bba75c1c32bee69847cec76f084241c133aa7013d83b0517c6a0) |
| 57 | advance | 150673830 | [0x631fc39a26c1…](https://testnet.bscscan.com/tx/0x631fc39a26c10c39241cc205b28ea8508fd12be446aa07c5d15902b6f11acb3f) |
| 58 | advance | 150673835 | [0xc0dcb256939d…](https://testnet.bscscan.com/tx/0xc0dcb256939da4019fe02af7f77cc747c3b086fa0d93576bbf111191840800a6) |
| 59 | advance | 150673840 | [0x2b6b33cc0c31…](https://testnet.bscscan.com/tx/0x2b6b33cc0c31717d30069894f915b75aa77b12030af97e5c9b238ff254a45951) |
| 60 | advance | 150673846 | [0x3c9de8aa861a…](https://testnet.bscscan.com/tx/0x3c9de8aa861ab9783173485252251a05149c2dd2690d7411c10f64183819d9b8) |
| 61 | advance | 150673851 | [0xce0a93556b1d…](https://testnet.bscscan.com/tx/0xce0a93556b1d649479617cb7bf3a547381a3a1aad4fc808835775f9af9078218) |
| 62 | advance | 150673857 | [0x6e1e28604c91…](https://testnet.bscscan.com/tx/0x6e1e28604c916fc0648af3f062764b830eeae1db97e017dfc4593412e44ad090) |
| 63 | advance | 150673862 | [0x89f3cf7b71a4…](https://testnet.bscscan.com/tx/0x89f3cf7b71a4cf7961b13c5d094b613d3005420d87557cbdd9e8eb1adb7c30a6) |
| 64 | advance | 150673867 | [0x67356679bb23…](https://testnet.bscscan.com/tx/0x67356679bb23ea621d33b16a8f7fbccb98ef96c71f5943d5b37a7601127c86da) |
| 65 | advance | 150673873 | [0x75e243743735…](https://testnet.bscscan.com/tx/0x75e2437437356cf479a39e5f0439f43fc23e0a24d8c3a50db61a042f7afa5fd5) |
| 66 | advance | 150673881 | [0x454a9d83e573…](https://testnet.bscscan.com/tx/0x454a9d83e573e8190a5e393f4434cea382c84fd5e2cb466a821c12dde0e26b04) |
| 67 | advance | 150673886 | [0x26c0f38702d0…](https://testnet.bscscan.com/tx/0x26c0f38702d04f8a8eb59cb65a2f0501a593a83b488e7a262f7406075082c9b7) |
| 68 | advance | 150673892 | [0x16d389de006c…](https://testnet.bscscan.com/tx/0x16d389de006c81b099dcd816be6b00997468fc9d815bd131d9477bc926c04663) |
