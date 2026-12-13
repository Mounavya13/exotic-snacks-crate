# Asset manifest

The production namespace is `public/rebuild-media/`. Asset paths are additive alongside the live storefront.

| Local file or family | Source | Usage |
| --- | --- | --- |
| brand/logo.webp and favicon.png | [Original brand mark](https://exoticsnackscrate.com/branding/logo-main.png) | Header, footer, crate artwork, favicon and Organization metadata |
| images/original-campaign-{540,960}.webp | [Original landing campaign](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/landing/fb3ed541-8bf7-4023-b18f-b10f3e8bbf32.png) | Brand story and Open Graph |
| categories/chips.webp | [Original Chips art](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/categories/db59358a-6857-450c-a761-a1385b3b5bba.jpg) | Collection page artwork |
| categories/drinks.webp | [Original Drinks art](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/categories/b483af5c-5d17-4bab-aa41-bf263bb271fc.png) | Collection page artwork |
| categories/oreo.webp | [Original Oreo art](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/categories/44af6c40-b567-4fb5-a3e8-9d5a2df4b02d.png) | Collection page artwork |
| categories/pringles.webp | [Original Pringles art](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/categories/95d76714-0a5a-488e-bfee-1862a9b011bb.png) | Collection page artwork |
| fonts/barlow-condensed-900.woff2 | [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | Display type. SIL Open Font License included |
| fonts/space-grotesk.woff2 | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | Body and controls. SIL Open Font License included |
| brand/mascot.webp | Original 360 px logo, masked to the existing wooden mascot | Animated hero centerpiece |
| images/cosmic-sky.webp | Empty upper-left crop of the original landing campaign | Cosmic hero background layer |
| images/hero-lays.webp | Additional transparent matte from the original Lays Kobe Beef product photo | Hero chips layer |

The interactive crate uses the original wooden mascot extracted from the authorized logo. Its package layers and all catalog imagery use actual storefront photos. Product photos use 240, 360 and 640 px maximum-edge WebP variants. Edge-connected pale studio backgrounds are removed where possible, and the remaining image is cropped to the product. Package branding and colors use the source photo.

## Original product photos

| Local files (240, 360 and 640 WebP) | Public source |
| --- | --- |
| products/extreme-sour-*.webp | [EXTREME SOUR](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/54f2c618-7cc6-4a38-b22f-f5a621ef16d2.png) |
| products/exotic-*.webp | [EXOTIC](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5fb6d7a3-bc46-4773-ac56-e4a46d9c0d04.png) |
| products/basic-refreshing-chamoy-*.webp | [Basic Refreshing Chamoy](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/dece35dd-2264-4561-835d-81073838179c.png) |
| products/cotton-candy-*.webp | [Cotton Candy](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/88314e55-bfe1-4480-8768-83fffd358b23.png) |
| products/pro-refreshing-chamoy-*.webp | [PRO REFRESHING CHAMOY](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/fbaaafd8-fd71-42f7-81a1-98876b401937.png) |
| products/spicy-pickle-kit-*.webp | [SPICY PICKLE KIT](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/68faf13c-f4c0-403d-9d0a-1854cae2ec33.png) |
| products/blue-tsunami-*.webp | [Blue Tsunami](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ea3d4040-3c1a-49b9-8dec-ffa9f8838571.png) |
| products/kitkat-chunky-rolo-*.webp | [Kitkat CHUNKY ROLO](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/c4bba340-6c89-4f4a-af54-c927806b24f7.png) |
| products/kitkat-cotton-candy-*.webp | [Kitkat Cotton candy](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/e5ee4cd3-de82-46c7-91a1-f9a809afc2d1.png) |
| products/kitkat-sweet-matcha-*.webp | [Kitkat sweet matcha](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/3027f183-26e1-4053-9d5f-155115e8a57f.png) |
| products/kitkat-cookie-dough-*.webp | [Kitkat COOKIE DOUGH](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/14e4fc40-b213-497e-80d7-aba17644fa0c.png) |
| products/kitkat-cookie-n-creme-*.webp | [Kitkat COOKIE N CREME](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/74195ea1-ad63-4962-944a-f8f32fbb1dc5.png) |
| products/kitkat-the-villain-*.webp | [Kitkat THE VILLAIN](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/310dde50-e8cf-4950-9cbb-9dce95148bcc.png) |
| products/kitkat-phantom-fingers-*.webp | [Kitkat PHANTOM FINGERS](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/faa5fd5f-a051-45b9-98e7-1be8d3cabb66.png) |
| products/kitkat-latte-*.webp | [Kitkat latte](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/237953be-cc40-48fb-a463-3901ab1f1bc0.png) |
| products/kit-kat-milky-bar-*.webp | [Kit Kat Milky Bar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/4065b41e-d450-46e0-8407-ca631a9c19a7.png) |
| products/pepero-pocky-snow-almond-*.webp | [Pepero pocky snow almond](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/579ff4b4-73a0-4f4e-a319-cf268a5f0dc1.png) |
| products/pocky-chocolate-*.webp | [Pocky Chocolate](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d2646324-c05f-4f0d-8899-fe2927188b31.png) |
| products/pocky-matcha-*.webp | [Pocky Matcha](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d19f3914-b2ac-4982-b22f-34a8e650b5b3.png) |
| products/pocky-almond-crush-*.webp | [Pocky Almond Crush](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5cbb05b6-a029-4c5a-a0b7-e184323bc3c1.png) |
| products/pocky-peanut-butter-*.webp | [Pocky Peanut Butter](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/697753f9-5020-4811-a4bd-7e8b38967a25.png) |
| products/pocky-strawberry-*.webp | [Pocky Strawberry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/b6f3dcfb-d107-4581-b9ae-f776e51d1474.png) |
| products/pocky-banana-*.webp | [Pocky Banana](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/56af9a13-7cba-4980-98cb-cc2ad46050b5.png) |
| products/pocky-dark-double-dipped-chocolate-*.webp | [Pocky dark double dipped chocolate](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ba3c32e9-36f5-4ec7-8e82-c946c6db4bb7.png) |
| products/pocky-mint-*.webp | [Pocky Mint](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/2a69bd32-bebe-4ef9-8225-6a0cb83182f0.png) |
| products/pocky-cocoa-nibs-*.webp | [Pocky cocoa nibs](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/89a6bea0-d2c6-45ee-977e-0aa4542f2e70.png) |
| products/oreo-double-mint-flavor-*.webp | [Oreo Double Mint Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/28bf366d-4758-41bf-bc06-22c13e6f14d9.png) |
| products/oreo-strawberry-cheesecake-flavor-*.webp | [Oreo Strawberry cheesecake flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/52140b3d-d0bf-48f9-9502-cf3f52923b1e.png) |
| products/oreo-ice-cream-matcha-flavor-*.webp | [Oreo Ice Cream Matcha Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/02ef1dda-94b7-4ada-902c-9ce37b2197a9.png) |
| products/oreo-birthday-cake-flavor-*.webp | [Oreo Birthday Cake Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ba86638f-9ec7-42a0-9049-a07a89302471.png) |
| products/oreo-vanilla-latte-flavor-*.webp | [Oreo Vanilla Latte Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ca4b8278-2541-4eb2-8082-547b4fa1bbef.png) |
| products/oreo-remix-raspberry-vanilla-flavor-*.webp | [Oreo Remix (Raspberry & Vanilla Flavor )](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d3d4ae9f-44d3-464c-979f-ed1c036f71a2.png) |
| products/oreo-remix-tiramisu-vanilla-flavor-*.webp | [Oreo Remix (Tiramisu & Vanilla Flavor )](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5e739799-d586-4b8e-9259-522bb7841861.png) |
| products/oreo-sour-patch-kids-*.webp | [Oreo Sour Patch kids](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5a4eb3f9-306c-40e5-8384-bfbc608fa033.png) |
| products/oreo-choc-o-brownie-flavor-*.webp | [Oreo Choc'O Brownie Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/7e3a3d6c-f106-4b93-9a89-8328f30829ae.png) |
| products/oreo-cinnanmon-flavor-*.webp | [Oreo Cinnanmon Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/97a6f69b-24e4-4488-8cf7-8dc07dfa2c89.png) |
| products/oreo-blueberry-and-raspberry-flavor-*.webp | [Oreo Blueberry and Raspberry Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/76fbe66b-237c-40d3-bea3-43e34bd896ab.png) |
| products/oreo-grape-peach-flavor-*.webp | [Oreo Grape & Peach Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ad57a8c2-292c-4833-a946-9bd8b336757f.png) |
| products/oreo-strawberry-flavor-*.webp | [Oreo Strawberry Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/9c696acb-de79-45af-8a08-7fc7251a28dd.png) |
| products/oreo-peach-flavor-*.webp | [Oreo Peach Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/45f237d6-5dfe-4f5b-a7af-5f7700f7d7f2.png) |
| products/oreo-savory-mushroom-flavor-*.webp | [Oreo Savory Mushroom flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/44dfad16-5df4-455c-9925-df4b1e9c24a2.png) |
| products/oreo-pistachio-cheese-flavor-*.webp | [Oreo Pistachio & Cheese Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/583519e9-e147-47d9-8247-8301e715092c.png) |
| products/oreo-cheese-flavor-*.webp | [Oreo Cheese Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/8a4c139a-c0c2-41fa-b09d-8c09e8eb5eba.png) |
| products/pringles-hot-blazin-chicken-flavor-*.webp | [Pringles Hot Blazin Chicken flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/21a35b2b-f557-47bb-915c-f43d37aeca39.png) |
| products/pringles-stranger-things-upside-down-bacon-*.webp | [Pringles Stranger Things Upside Down Bacon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/1dca43fb-f7af-4bdd-84c8-e86339bc59e3.png) |
| products/pringles-stranger-things-upside-down-steak-*.webp | [Pringles Stranger Things Upside Down Steak](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/402de382-94c7-40db-8531-22cc2a983cae.png) |
| products/pringles-burger-king-flame-grilled-steak-flavor-*.webp | [Pringles Burger King Flame Grilled Steak Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/8d95b44a-6ea0-4453-962e-8e0c7f7a4914.png) |
| products/pringles-burger-king-bacon-double-cheese-xl-flavor-*.webp | [Pringles Burger King Bacon Double Cheese XL Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/495d936f-c561-49aa-b96b-1a6ea7476211.png) |
| products/pringles-burger-king-chicken-royale-*.webp | [Pringles Burger King Chicken Royale](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/93041fff-0f1e-4c91-9554-3db79b9b5152.png) |
| products/pringles-chile-lime-flavor-*.webp | [Pringles Chile & Lime Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/47e3bb37-4e01-41eb-9453-52c0c00c0ab8.png) |
| products/pringles-mexican-street-corn-flavor-*.webp | [Pringles Mexican Street Corn Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/2321bcbc-3476-4bc6-bb4a-68c34a2df368.png) |
| products/pringles-all-dressed-flavor-*.webp | [Pringles All Dressed Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/b189634d-a9d3-4689-b4fe-20d3bd7a4970.png) |
| products/pringles-passport-thai-style-green-curry-flavor-*.webp | [Pringles Passport Thai Style Green Curry Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/3801b9b2-fa5f-414b-b79f-da2013258735.png) |
| products/pringles-ketchup-*.webp | [Pringles Ketchup](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/0c05da75-a355-441d-ad18-1dcb660b4284.png) |
| products/pringles-buffalo-ranch-*.webp | [Pringles Buffalo Ranch](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/a7a97baa-bb66-4709-b2d9-414c0746cd81.png) |
| products/pringles-passport-chinese-style-sweet-sticky-wings-*.webp | [Pringles Passport Chinese Style Sweet & Sticky Wings](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/c3941418-4392-4b29-a2d7-cb746f43e8f7.png) |
| products/pringles-street-taco-*.webp | [Pringles Street Taco](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/4de91b22-3ffa-466d-b8eb-4fc3bb65616d.png) |
| products/pringles-spicy-hot-pot-*.webp | [Pringles Spicy Hot Pot](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ae0fcbdd-4381-4121-9334-283f293dd62c.png) |
| products/pringles-ketchup-flavor-*.webp | [Pringles Ketchup Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d7a6403b-9f4b-40f0-adaf-3c30fda2960b.png) |
| products/pringles-sweet-chilli-sauce-flavor-*.webp | [Pringles Sweet Chilli Sauce Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ddf44779-30a3-4228-ad33-29824c13c92a.png) |
| products/pringles-masala-flavor-*.webp | [Pringles Masala Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d03c5785-3805-4830-b893-29a68da02b66.png) |
| products/pringles-flamin-cheese-flavor-*.webp | [Pringles Flamin Cheese flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/060ac2c1-a5e3-46bf-9220-e1ff5932ce5d.png) |
| products/monster-3x-energy-*.webp | [Monster 3X Energy](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/7ea48253-09e8-45f5-9390-08d892a1d78a.png) |
| products/monster-mixxd-punch-*.webp | [Monster MIXXD Punch](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/3cd70359-41e2-4029-96da-fcf6ba2dfb40.png) |
| products/monster-full-throttle-zero-sugar-*.webp | [Monster Full Throttle Zero Sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/c44de941-1abb-4ec0-a087-0538a142f022.png) |
| products/monster-pipeline-punch-*.webp | [Monster Pipeline Punch](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ffbeaf90-5f70-422a-9106-b2725c113aef.png) |
| products/monster-ripper-juiced-*.webp | [Monster Ripper Juiced](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/423e7733-dbc3-4213-a110-404f319eaf0c.png) |
| products/monster-nitro-cosmic-peach-*.webp | [Monster Nitro Cosmic Peach](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/fc4a9d7b-db31-4787-9669-c06a3f6da118.png) |
| products/monster-vr-46-the-doctor-zero-sugar-*.webp | [Monster VR 46 THE DOCTOR Zero Sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/bbc9e3a4-44f5-4be5-9602-4ce71d05f979.png) |
| products/monster-vr-46-the-doctor-*.webp | [Monster VR 46 THE DOCTOR](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5bb9c2c9-0767-4a50-a7ce-c35a047a4734.png) |
| products/monster-ultra-citra-zero-sugar-*.webp | [Monster ultra citra zero sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/c015cdd3-ceac-45ea-8126-fbc24fab2f33.png) |
| products/yoghurt-drink-strawberry-flavor-*.webp | [Yoghurt Drink Strawberry Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/fab79925-84c3-4899-8bd0-37b3dc4662c8.png) |
| products/yoghurt-drink-mango-flavor-*.webp | [Yoghurt Drink Mango Flavor](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/0be569fc-eacc-4bdc-85ab-3cac11e064ca.png) |
| products/7up-low-sugar-salted-lemon-*.webp | [7up Low sugar salted Lemon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/78c7f9e3-376a-4979-bbed-71d926b9d44f.png) |
| products/7up-lemon-*.webp | [7up Lemon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/2f46e515-10af-4544-a43a-8d3c2b659b50.png) |
| products/air-heads-soda-blue-raspberry-*.webp | [AIR HEADS soda Blue Raspberry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/362aca39-e316-4665-81f1-44fbc3c2aebe.png) |
| products/air-heads-soda-strawberry-*.webp | [AIR HEADS soda STRAWBERRY](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/f713ea14-c889-45e6-bfef-ab0440c9e004.png) |
| products/snickers-flavored-reduced-fat-chocolate-milk-*.webp | [SNICKERS Flavored Reduced Fat CHOCOLATE MILK](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/2d555115-da92-49a9-bc47-1f81e2335a04.png) |
| products/milky-way-reduced-fat-chocolate-milk-*.webp | [MILKY WAY Reduced Fat CHOCOLATE MILK](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/8785c03d-b571-4e9a-9008-54a88bbeffc9.png) |
| products/twix-reduced-fat-chocolate-milk-*.webp | [Twix Reduced Fat Chocolate Milk](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/aa9cd0cd-2709-4838-9fba-a0991d5ab3eb.png) |
| products/pepsi-peach-*.webp | [Pepsi Peach](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/098bf47f-6ba0-423e-a1f8-f4e7198d5cb2.png) |
| products/pepsi-cola-zero-sugar-*.webp | [Pepsi Cola Zero Sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/228076bc-42e7-4e8b-91dd-941bd9d8122b.png) |
| products/pepsi-lime-zero-sugar-*.webp | [Pepsi Lime Zero Sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/54203b42-702e-481c-8038-3932f54f6abf.png) |
| products/pepsi-bamboo-yuzu-*.webp | [Pepsi Bamboo Yuzu](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/da4cbad3-d54d-4e81-b4bb-f46aa76dfeaa.png) |
| products/pepsi-osmnathus-*.webp | [Pepsi Osmnathus](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/5a96bf23-f1d4-489f-9241-afc761734df2.png) |
| products/sprite-raspberry-lemon-zero-sugar-*.webp | [Sprite Raspberry lemon Zero Sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/f49e6897-2b9c-4c80-bac2-ededbbddb4ed.png) |
| products/dr-pepper-cherry-crush-*.webp | [Dr Pepper Cherry Crush](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/e17f1022-f6ef-4412-bd14-912526599e30.png) |
| products/dr-pepper-cream-swirl-*.webp | [Dr Pepper Cream Swirl](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/7ebb0684-01d2-4245-962d-83216b5ee733.png) |
| products/mirinda-orange-*.webp | [Mirinda Orange](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ac014973-b3e6-4aeb-9eae-d852c29f1542.png) |
| products/mirinda-baifeng-peach-*.webp | [Mirinda Baifeng Peach](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/207104ce-00ba-45a1-b16e-f0c18ac98d90.png) |
| products/mirinda-watermlon-*.webp | [Mirinda Watermlon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/b93f2f93-5fc8-4099-976b-3f431fb5cf01.png) |
| products/warheads-sour-blue-raspberry-*.webp | [Warheads sour Blue Raspberry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/577b4a8d-4278-48bd-8afe-6d469b367153.png) |
| products/fanta-grape-*.webp | [Fanta Grape](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/08a03e05-e92e-458b-bed9-b29b0b028cb6.png) |
| products/canada-dry-black-cherry-*.webp | [Canada Dry Black Cherry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/74b0cabe-460e-460d-98b8-a91a57f7051d.png) |
| products/canada-dry-peach-mango-*.webp | [Canada Dry Peach Mango](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/1081e417-18fa-41ce-93bd-133adc7eadbb.png) |
| products/canada-dry-peach-mango-zero-sugar-*.webp | [Canada Dry Peach Mango zero sugar](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/7bda4dff-0ce5-4bab-9772-dc01ed4cb6da.png) |
| products/fanta-lime-*.webp | [Fanta Lime](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/1168050c-8378-4edc-900c-a795c54ba4eb.png) |
| products/mountain-dew-trolli-cherry-lemon-*.webp | [Mountain Dew Trolli Cherry lemon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ca310dec-5b06-48f0-9fe9-0b1e725ecadd.png) |
| products/coke-strawberry-*.webp | [Coke Strawberry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/eb2a1130-4738-4c69-9674-46f20da67772.png) |
| products/fanta-orange-*.webp | [Fanta Orange](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/ac99d29c-5dd7-4827-869b-63f452e6138a.png) |
| products/fanta-greenapple-*.webp | [Fanta Greenapple](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/d36d679e-5d98-4601-8a13-da5af724963d.png) |
| products/watermelon-*.webp | [Watermelon](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/e06f5506-0acf-47f6-b20b-619c3152c983.png) |
| products/fanta-tropical-*.webp | [Fanta Tropical](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/c08a32eb-3016-4fbf-aa69-d5e2cf174193.png) |
| products/fanta-pineapple-*.webp | [Fanta Pineapple](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/176a27b0-2cf6-437d-a45a-0d287a8aa5cc.png) |
| products/fanta-lychee-*.webp | [Fanta lychee](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/64e1ccc0-2432-44d1-9298-8714e9536b75.png) |
| products/fanta-peach-*.webp | [Fanta Peach](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/61835d8c-f380-4172-a5d6-8b46d4c465df.jpg) |
| products/canadian-crush-pink-cream-soda-*.webp | [Canadian Crush Pink Cream Soda](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/18168ac9-39d2-4a87-9109-654ed90578cb.jpg) |
| products/crush-cream-soda-mousse-clear-canadian-soda-*.webp | [Crush Cream Soda Mousse Clear Canadian Soda](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/05550081-18ea-4ee8-9608-af38c98bc76f.jpg) |
| products/crush-blue-raspberry-*.webp | [Crush Blue Raspberry](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/0c4fb595-a76a-4aa4-a2b3-ef7de7d8675f.webp) |
| products/dr-pepper-vanilla-float-btl-*.webp | [Dr Pepper Vanilla Float Btl](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/af9becdc-9dc9-44c4-bc72-5a3c76fa5afc.png) |
| products/mountian-dew-pitch-black-*.webp | [Mountian Dew Pitch Black](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/de351da1-5f8b-4862-a63f-47da2dd1d1f9.jpg) |
| products/mountian-dew-super-nova-*.webp | [Mountian Dew Super Nova](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/66661b26-38ad-442c-aba4-7af2208b46aa.png) |
| products/mountian-dew-summer-freeze-*.webp | [Mountian Dew Summer Freeze](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/df500143-6654-4955-8b99-bfba7f1245e6.png) |
| products/fanta-jasmine-peach-*.webp | [Fanta Jasmine Peach](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/95c75eb1-07e4-4562-9bc4-637ccb363c5f.jpg) |
| products/dr-pepper-vanilla-float-*.webp | [Dr.pepper Vanilla float](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/9e87d0a1-eb0e-4828-a58f-4d8371ea4e42.png) |
| products/lays-kobe-beef-*.webp | [Lays Kobe Beef](https://exoticsnackscrate-prod-images.s3.us-east-1.amazonaws.com/products/f7ac4cdc-e92f-41ab-85f3-5f9fd4facebf.png) |

## Brand color samples

Logo pixels (78, 145), (247, 108), and (235, 164) yielded deep purple #682B93, turquoise #01CED1 and near-white #FAEDF8. Banner pixels (35, 140) and (760, 120) yielded midnight navy #01032E and cosmic blue #0259AF. The phase uses those sampled colors for the core identity and retains the untouched logo in the header and footer.

## Missing source assets

- Approved product-ready crate geometry, textures, label artwork and an open/close rig, or approved transparent footage/image frames of the branded crate.
- Dedicated category art for Kit Kat, Pickle Kits and Pocky. Actual products represent these categories in the landing page.
- Original store or team photography. The brand story uses the published campaign image.
- Original source fonts were system fonts. The two display/body families above are locally hosted additions.

## Phase 3 3D hero

The crate is generated from local Three.js geometry and a deterministic grain texture. The existing brand mark supplies the crate decal. Existing product cutouts supply image planes in the scene. The original illustrated mascot and product composition remain available as the static fallback. No model or new product artwork was downloaded. [Phase 3 implementation report](phase3-implementation-report.md)
