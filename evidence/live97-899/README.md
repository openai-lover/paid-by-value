# A ten-invoice round on BSC testnet

[PaidByValue](https://testnet.bscscan.com/address/0xdbd231B3E7827A7F3c44B27626e1F1177C3A02A0) · [RoundRegistry](https://testnet.bscscan.com/address/0xb00418B0b3Dd0471908d15E5B08e3199B9ae4AA6) · [Final event](https://testnet.bscscan.com/tx/0x50254c60334f9528abf3e86d8e0bd1dbc81de0674b13b01be10be95ba3e00e54) · [Public record](round.json)

In this round three synthetic vendors registered ten encrypted invoices. The buyer agreed to all ten and left invoice one unpaid. Nine calls emitted Received. Each had one matching ConfidentialTransfer. We checked that the temporary operator permission was off again. The public book reached step 30 and produced a decision handle. The book and reviewer had access. Three vendor addresses did not.

The synthetic buyer used an SDK permit limited to the test token and read nine encrypted transfer amounts. They sum to **899 test units**, with a denominator of 1,000. The designated reviewer used a separate signed SDK read and recovered decision 1. These signed reads are operator observations. A third party can check the receipts, handles and permissions but cannot reproduce the private reads from this report. No credentials, permits or signatures are bundled. The [separate 900 trial](../live97/round.json) used the same amounts and omitted the fourth invoice.

The table covers 67 transactions including issuance and wrapping of test tokens. It excludes the faucet and three gas distributions. All references are random, and no real invoices or mainnet assets were involved. The browser checks the contract, roster and current phase against a fresh block. It does not request a signature. A read-only receipt check is available with `node scripts/check-live97.mjs` after installing dependencies.

| # | Operation | Block | Explorer |
|---:|---|---:|---|
| 1 | create book | 150697408 | [0xcb1bb788a3d2…](https://testnet.bscscan.com/tx/0xcb1bb788a3d27c631dcbd9d5c63cb2ea7012b6bbdec133cd9565e05ae10bf740) |
| 2 | register | 150697464 | [0xdcb8304ade35…](https://testnet.bscscan.com/tx/0xdcb8304ade3599852e32374e85e0297dc11b72f60417e6ad544839f2de574f93) |
| 3 | agree | 150697468 | [0xd104bffa79aa…](https://testnet.bscscan.com/tx/0xd104bffa79aae64e75ef65e1fe62e7f4444452c6e23ac2f3c33d050434b4b479) |
| 4 | register | 150697473 | [0x7def7390c8ac…](https://testnet.bscscan.com/tx/0x7def7390c8ac9b0d855f9cba2c0a0184e28d547228245723c655e2e88fd58253) |
| 5 | agree | 150697478 | [0xa5a4e60141ea…](https://testnet.bscscan.com/tx/0xa5a4e60141eaf95b3411ab79732077eed2c3aa2b13ecc651f72671c53a7d0eef) |
| 6 | register | 150697483 | [0xc89b461c3ef4…](https://testnet.bscscan.com/tx/0xc89b461c3ef4dba7d86b6f7d82a29ec64c1cb463302abefc82de9d043990a9dc) |
| 7 | agree | 150697487 | [0xad48c9092c79…](https://testnet.bscscan.com/tx/0xad48c9092c79a818b6ccd6c684411eeea655b4101a3bf1fcace5a0aa3d5c064e) |
| 8 | register | 150697492 | [0x0085368b212b…](https://testnet.bscscan.com/tx/0x0085368b212bab51f3852d70976073f25dc9b052d346c146924c5a493d9a6fa7) |
| 9 | agree | 150697497 | [0x88c1bfdb3db3…](https://testnet.bscscan.com/tx/0x88c1bfdb3db3feb1f425514d9b812e5860a6d1a2446bdb2790b5d638a1982a14) |
| 10 | register | 150697501 | [0xdf3b4ed7e581…](https://testnet.bscscan.com/tx/0xdf3b4ed7e58101c9f6c0d81d83e4688ea544bc9ab7319520522040ed3cef3bce) |
| 11 | agree | 150697506 | [0x14d08580fe91…](https://testnet.bscscan.com/tx/0x14d08580fe91efc5fd2da418da5c19b66d71743a94a6ba72a8122e3d38535fa5) |
| 12 | register | 150697511 | [0x11cb4bcd4ac7…](https://testnet.bscscan.com/tx/0x11cb4bcd4ac7c04b2d6cb3b49477c9f8a393a278f7d92e8a647d9c8827237e9e) |
| 13 | agree | 150697515 | [0xa5b2327d3838…](https://testnet.bscscan.com/tx/0xa5b2327d38389e699c5b1819bef29de8a4ea78bbe3ca9b0ae59ee0a433ab88d6) |
| 14 | register | 150697520 | [0x9155abaa3f87…](https://testnet.bscscan.com/tx/0x9155abaa3f879a130faf1d3128faa03f8c324280aef8a10df6e31c9527b1de16) |
| 15 | agree | 150697525 | [0xc13ce32be10c…](https://testnet.bscscan.com/tx/0xc13ce32be10c14011655ca8b0c2b8b961f511d80edb4089fb12c3c8ed904928b) |
| 16 | register | 150697530 | [0x4abdc1e94f89…](https://testnet.bscscan.com/tx/0x4abdc1e94f89a6cf3c73fa008869ea36e3c6ed25eecc30884912d5837ae49a7b) |
| 17 | agree | 150697535 | [0x1e50a4d377be…](https://testnet.bscscan.com/tx/0x1e50a4d377be95510b1d34f0b7927b0476c2d2e24bf7355d67d4149ad594f412) |
| 18 | register | 150697540 | [0x7dbc29a99705…](https://testnet.bscscan.com/tx/0x7dbc29a99705088321cdbeb21ca41acb340e748d6139a611471ca785e6f43080) |
| 19 | agree | 150697545 | [0xa81e525e7fbb…](https://testnet.bscscan.com/tx/0xa81e525e7fbbc5479b8b428bbb3432d64bf52e76a6b4f90998a30efbecb6f0a1) |
| 20 | register | 150697550 | [0xfcab94f53d1f…](https://testnet.bscscan.com/tx/0xfcab94f53d1fefb7e9fbc61fb429cb3029e6a6ef304e8ba0cab37540045223bd) |
| 21 | agree | 150697554 | [0x09c7c6ad63cd…](https://testnet.bscscan.com/tx/0x09c7c6ad63cd76ac63f893c5b0f1de02789bfefd4cacf406ac991db8dab733c7) |
| 22 | mint | 150697563 | [0x724de1933aed…](https://testnet.bscscan.com/tx/0x724de1933aed7030c9caea664d1e51f28a8cd8d214c653671597484285f65965) |
| 23 | approve | 150697568 | [0x11a6db6df09e…](https://testnet.bscscan.com/tx/0x11a6db6df09e0680976ec9ce0bc0fdfb574b4e412812ea11d9cbced6b1671b78) |
| 24 | wrap | 150697574 | [0x716d83792068…](https://testnet.bscscan.com/tx/0x716d83792068239f34a84ee32fe9d98423a9d12f838d5106659b5889d71e45fb) |
| 25 | lock | 150698775 | [0x37c26d72b30e…](https://testnet.bscscan.com/tx/0x37c26d72b30ec8aa430ef028e903a33a22f8e15022069767a43a3e1db865ebf9) |
| 26 | open | 150698782 | [0x84584820d452…](https://testnet.bscscan.com/tx/0x84584820d45273c5cdef8a65b0f22fe7a3aeec52682fba32d75a6b9bafd6d819) |
| 27 | grant | 150698788 | [0x421ace48cbb1…](https://testnet.bscscan.com/tx/0x421ace48cbb1fad35f0f668aa752d995d0911431ce214724856ee6b39498e8ff) |
| 28 | pay | 150698791 | [0xd8fed9a73bef…](https://testnet.bscscan.com/tx/0xd8fed9a73bef03a83667f6cab12cb7177a91c577e4abfec72d16ecaaa99c55e3) |
| 29 | pay | 150698793 | [0xd02b9e0b4e06…](https://testnet.bscscan.com/tx/0xd02b9e0b4e0694e35a273c71044561b7262bfa01aa02f136194b840af1dc9169) |
| 30 | pay | 150698795 | [0x624d11d80dd7…](https://testnet.bscscan.com/tx/0x624d11d80dd73e0ad0aa78eb2ca54de86385e6fb19ff32235e6ddf5c255b65ee) |
| 31 | pay | 150698797 | [0x95957da12a35…](https://testnet.bscscan.com/tx/0x95957da12a358ee7024555c99b2b7052278084dfc07b54d081772878137ae1d9) |
| 32 | pay | 150698799 | [0x0574bb3d3a4a…](https://testnet.bscscan.com/tx/0x0574bb3d3a4a5246929c0ef45e6b9b1a2f9896275d7abe94e2dd124a66365d70) |
| 33 | pay | 150698802 | [0x880f93fd4bde…](https://testnet.bscscan.com/tx/0x880f93fd4bde03291cbc30cec335fc8152962741e9237c7847c2c56658d56780) |
| 34 | pay | 150698804 | [0x7d047873f492…](https://testnet.bscscan.com/tx/0x7d047873f4920575b216b0efe413dd70742322ebef5f4d517d9ff2acd0a7f5d6) |
| 35 | pay | 150698806 | [0xd19d169b48eb…](https://testnet.bscscan.com/tx/0xd19d169b48ebf1b2073d5ad43c6eade6bafc986ad63734a4d185d35d6956b3b8) |
| 36 | pay | 150698808 | [0x617e1838c0cf…](https://testnet.bscscan.com/tx/0x617e1838c0cfd4b392db748509813ed2d1ee4a18c081f0d0af54742176f3c3ec) |
| 37 | revoke | 150698809 | [0xa526ca3ea6ec…](https://testnet.bscscan.com/tx/0xa526ca3ea6eca472d89d8ab0520f3ade5e9f477e8e4b9a05b3c881253790fba3) |
| 38 | advance | 150699189 | [0xfd1cc53bd5dd…](https://testnet.bscscan.com/tx/0xfd1cc53bd5dd25ef0b590a6a2e4aac093190114ea789eaca53ad51d1ea561c2b) |
| 39 | advance | 150699194 | [0xf1ab8fa60765…](https://testnet.bscscan.com/tx/0xf1ab8fa60765560a5dc689e5f775357ec5a4a80d235f163b348e1d8fa6ad7acf) |
| 40 | advance | 150699199 | [0x9c032b5d7a1c…](https://testnet.bscscan.com/tx/0x9c032b5d7a1c96f64ae6ee1b0c12ae87ec8077ac7489e1082f4bc548aafe4742) |
| 41 | advance | 150699204 | [0xae66d19bdf32…](https://testnet.bscscan.com/tx/0xae66d19bdf32f68c6b961f8c4e9da5ab50659cb43b6aa9d70c03848ef6d2a9de) |
| 42 | advance | 150699211 | [0x2bb128eb18f8…](https://testnet.bscscan.com/tx/0x2bb128eb18f8487b2dbacd18a5db35202c2d3dddeff6a87aa3a78ccdb7629a36) |
| 43 | advance | 150699217 | [0x87d32907b145…](https://testnet.bscscan.com/tx/0x87d32907b14554a293e60b9a7bfdaa87bc06ba0cfea690b7f65049ff842d64a4) |
| 44 | advance | 150699222 | [0x0275e5e61039…](https://testnet.bscscan.com/tx/0x0275e5e610399371d675d031213365b20af8fc35d317490696736cc46115bf6b) |
| 45 | advance | 150699228 | [0xc1a1a09ca7fb…](https://testnet.bscscan.com/tx/0xc1a1a09ca7fb0adc43d9e41e3e282295e65e3dec6fab57d5f119b99f66e2e426) |
| 46 | advance | 150699233 | [0xcd40b796d128…](https://testnet.bscscan.com/tx/0xcd40b796d1284c94576d85a6e8476c9028245e462b7c166389eda2f09e8e4d7c) |
| 47 | advance | 150699239 | [0x9b1e6104d153…](https://testnet.bscscan.com/tx/0x9b1e6104d15347d03144451bb6bb71792958a0ab2a9a8490dd152871d1d94a88) |
| 48 | advance | 150699244 | [0x13bbc3de8e07…](https://testnet.bscscan.com/tx/0x13bbc3de8e070d8fdad90b4bf6b84cb8ab23d61051e1812c5e48979f72dc0b0f) |
| 49 | advance | 150699250 | [0xe7b95f4fb4c8…](https://testnet.bscscan.com/tx/0xe7b95f4fb4c82145ba4d746c41c2cf3e383ca5cb236b9250da898218b6cc903b) |
| 50 | advance | 150699255 | [0xd4450cf17665…](https://testnet.bscscan.com/tx/0xd4450cf1766522fb4d34c1614777e19aed01f148c891906f3e7679f52e859ef0) |
| 51 | advance | 150699261 | [0xcd54784ded39…](https://testnet.bscscan.com/tx/0xcd54784ded39bb3a13a8f954ee2f67844bfae252c80d975830525b450211c3aa) |
| 52 | advance | 150699266 | [0xfdd40f7b672a…](https://testnet.bscscan.com/tx/0xfdd40f7b672a9e9ae2054f961454428001d9662aa711da3e711ba43d1f1d228d) |
| 53 | advance | 150699271 | [0x67d3cbb92d8b…](https://testnet.bscscan.com/tx/0x67d3cbb92d8b674900e81394b4d6475ab4b00cb212ecb7983e6e1d7aac1cb7fd) |
| 54 | advance | 150699276 | [0x8923d0711058…](https://testnet.bscscan.com/tx/0x8923d0711058b7fa1206c0f275a4fbadad23b8fbcc73b04b67a23004e629f819) |
| 55 | advance | 150699282 | [0x570bf742333a…](https://testnet.bscscan.com/tx/0x570bf742333af8f5ced58d4efc2cf1832d88a9da1566ea736b281c5c061f2c21) |
| 56 | advance | 150699288 | [0xefa2973e5bb2…](https://testnet.bscscan.com/tx/0xefa2973e5bb2075f293865d91d535eb2e65148701c8addf6f501f56cb8c4a27f) |
| 57 | advance | 150699296 | [0x880b279f0b14…](https://testnet.bscscan.com/tx/0x880b279f0b143115932451f0b0b3cf3affb7baed9f32494773670b461454eb4f) |
| 58 | advance | 150699301 | [0xde2c54243e21…](https://testnet.bscscan.com/tx/0xde2c54243e211580fe066c6fc44a9f7be6136c7e32e405860f094877683c5ddc) |
| 59 | advance | 150699306 | [0x8094566aadf8…](https://testnet.bscscan.com/tx/0x8094566aadf82509130367916430967e298adfe9742c96a7e1f84cebe85809dc) |
| 60 | advance | 150699311 | [0x4377c0671b7c…](https://testnet.bscscan.com/tx/0x4377c0671b7c14b87ba034b04648c8f88318157af6097e8f9e9f96cddaf9f837) |
| 61 | advance | 150699316 | [0x054fa0a6c9b4…](https://testnet.bscscan.com/tx/0x054fa0a6c9b445a9189b74c10652741b7edb2ad7fa7fff235793bba893966508) |
| 62 | advance | 150699322 | [0xcc5a55754903…](https://testnet.bscscan.com/tx/0xcc5a55754903ef19ddf52547b5a8a674161b4c20b87c3017b06552e9e2dc92af) |
| 63 | advance | 150699327 | [0x8e711480c152…](https://testnet.bscscan.com/tx/0x8e711480c152418c7baa362c87254ae6408f5179a478ebbfc358bc7796f17765) |
| 64 | advance | 150699333 | [0x05c7a471a7f4…](https://testnet.bscscan.com/tx/0x05c7a471a7f47661f9a70b740ddd5045a341736a878e124b72ccbcd1882a9482) |
| 65 | advance | 150699338 | [0x69f64b07bc18…](https://testnet.bscscan.com/tx/0x69f64b07bc18b9b6a7275b01a62db3b9edfcab1db1e9a2de718600eda80c9b48) |
| 66 | advance | 150699343 | [0x8fc2dd301145…](https://testnet.bscscan.com/tx/0x8fc2dd30114552c2d4d6d59bf2b91f83326dc08726a15c8b255ba355744105de) |
| 67 | advance | 150699348 | [0x50254c60334f…](https://testnet.bscscan.com/tx/0x50254c60334f9528abf3e86d8e0bd1dbc81de0674b13b01be10be95ba3e00e54) |
