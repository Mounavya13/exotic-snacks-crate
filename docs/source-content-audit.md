# Exotic Snacks Crate source audit

Audited 13 December 2026. The [original storefront](https://exoticsnackscrate.com/) is the source for catalog, copy and legal content. See the [Phase 2 location audit](location-verification.md) for independent tenant verification.

## Coverage and method

- Fetched the document over HTTPS and inspected the rendered Chromium DOM, title and metadata, links, image sources, form controls and network responses. Followed internal navigation, compared routes declared in the public JavaScript bundle, and cross-checked the paginated public catalog with all 116 product-detail routes.
- The apex and www hosts served the same HTML shell. The original /robots.txt and /sitemap.xml also returned that HTML shell with status 200, so neither yielded a valid discovery document. Search indexing did not provide additional client routes.
- The current storefront renders the same Exotic Snacks Crate title and a viewport declaration across inspected pages. No page-specific description, canonical, Open Graph, social card or structured business data appeared.
- A public Stripe-backed checkout, account creation and sign-in are present. Anonymous session restoration returns 401 as expected. Authenticated /profile, /orders and /admin are protected by sign-in and were not accessed. Administrative child routes are out of scope.

## Content and destination map

| Original route or content | Source experience | Rebuild destination |
| --- | --- | --- |
| / | Original logo, seven category links, hero campaign image, Collections, New Products, Account and shopping cart | Header, opening crate, Browse by collection and New products sections |
| /collections and /collections/all | Collection index and whole-catalog listing | Internal collection index, full catalog, and seven dedicated collection routes |
| /collections/chips | Chips (1 products) | Internal collection route and homepage category preview |
| /collections/drinks | Drinks (53 products) | Internal collection route and homepage category preview |
| /collections/kit-kat | Kit Kat (9 products) | Internal collection route and homepage category preview |
| /collections/oreo | Oreo (17 products) | Internal collection route and homepage category preview |
| /collections/pickle-kits | Pickle Kits (7 products) | Internal collection route and homepage category preview |
| /collections/pocky | Pocky (10 products) | Internal collection route and homepage category preview |
| /collections/pringles | Pringles (19 products) | Internal collection route and homepage category preview |
| /products/:productId and /collections/:collectionId/products/:productId | Package image, USD price, inventory, quantity, Add to Cart, Description, Reviews and related items where available | Internal product details and compatible collection-scoped aliases |
| /about | Mission, offer, quality and sourcing, stay-connected copy | Homepage story and internal /about |
| /contact | Support, response expectations, online ordering, operating hours, wholesale and partnership inquiries | Internal /contact with email links |
| /locations | 14 listed addresses in five states, each with a Google Maps search link | Internal /locations includes only independently corroborated tenant evidence. See location-verification.md |
| /careers | Job Application form with full name, email, phone, state and résumé | Internal /careers with a careers-inquiry email link. The source form has no submission integration |
| /privacy-policy, /shipping-policy, /refund-policy, /terms-of-service | Separate legal documents | Four internal standalone legal routes preserve the original wording |
| /cart, /checkout, /order-success | Cart, checkout, Stripe and order confirmation | Internal cart and checkout review, with merchant authentication and payments pending |
| /sign-in, /sign-up, /profile, /orders | Account and authenticated profile/order history | Internal account and support routes. Protected actions require merchant integration |
| Footer newsletter | Email input, Subscribe button and drops/deals/offer copy | No subscription form is shown because the source has no submission handler or mailing service |

## Header, home and footer

- The header-logo asset is /branding/logo-main.png. The 360 × 360 transparent PNG shows purple and teal lettering and a walking crate mascot. The CSS uses purple and turquoise tones and a system font stack. The logo also serves as the favicon and Apple touch icon.
- Home uses one featured-snacks image and shows the first eight recent products in the exact order recorded below. No active discount banner or mystery-box module was rendered. Public landing settings contain a disabled first-crate shipping offer and a disabled Mystery Boxes draft. Neither draft is used.
- Collection descriptions were blank. Chips, Drinks, Oreo and Pringles have dedicated source banners. Kit Kat, Pickle Kits and Pocky show a package-emoji fallback on the source page.
- Footer sections are Exotic Snacks Crate, Quick Links and Sign Up For Our Newsletter. The source reads “We source unique and limited-edition snacks from around the globe so every order feels like discovery.” Its newsletter reads “Get product drops, bundle deals, and surprise offers first.” Footer copyright is © 2026 Exotic Snacks Crate. All rights reserved.
- The original responsive menu includes Home, Shop all products, category links, Sign in and Create account. The footer contains Privacy Policy, Shipping Policy, Refund Policy, Terms of Service, Contact Information, About Us and Careers.
- Original image hosting is first-party static branding and the storefront’s Amazon S3 bucket. The original locations page includes a dormant Google Maps JavaScript integration and working external Google Maps directions links. The checkout names Stripe. No verified social profile, contact-form endpoint, store phone, store hours, store photo, FAQ page, testimonial or published review appeared. Product Reviews uses a “Reviews coming soon” placeholder. No public promotional offer was active.

## Storefront controls and transaction states

- The collection index displays Collections and Shop all products. The collection detail view has availability choices All, In stock and Out of stock. Sort choices are Most relevant, Best selling, alphabetical ascending and descending, price low to high and high to low, and date old to new and new to old. The default sort is Date, new to old. Collection cards provide Quick View, Add to cart and quantity controls. Many collections load more items on demand. These controls remain available at the original collection URLs.
- Sign In requires email and password and offers password visibility, Create one and Continue shopping. Sign Up requires full name, email, password and confirmation, and links to Sign in and Continue shopping.
- Anonymous /profile and /orders redirect to /sign-in. Opening /order-success without a completed order returns to the home page. Guessed /account and /checkout/success routes render no standalone page and are not used.
- The empty cart reads ?Your cart is empty.? Checkout reads ?Your cart is empty. Add items before checking out.? Both offer Continue shopping. The public checkout configuration returned a shipping amount, while the Shipping Policy describes calculation at checkout. The rebuild shows an estimated subtotal from the catalog snapshot. Checkout pricing requires merchant validation.
- Adding EXTREME SOUR in an isolated Chromium session opened the original cart drawer. View Cart carried the item and USD subtotal into the cart. Cart controls show quantity, removal, Update Cart, Continue Shopping, an order note, a substitution preference, and Check Out. A full page reload reset this guest cart during the audit.
- The drawer’s Checkout link showed guest checkout, Sign in, Shipping & location, and Order summary. Inputs cover name, email, phone, street address, apartment or suite, city, state, ZIP code, country and delivery notes. The selector displays United States and Canada while the published Shipping Policy specifies U.S. shipping. The landing page makes no Canadian shipping claim. The Pay with Stripe control was inspected without submitting payment.
- The disabled mystery-box draft points to /collections/mystery-box. That route currently renders an empty collection and has no active offering.

## Editorial and policy copy inventory

### [About Us](https://exoticsnackscrate.com/about)

>About Us
> 
> Curating rare snacks and drinks from around the world.
> 
> Our mission
> 
> Exotic Snacks Crate brings hard-to-find treats to snack lovers across the United States. From limited-edition chips and international sodas to mystery boxes packed with surprises, we hunt down flavors you will not find at ordinary grocery stores.
> 
> What we offer
> 
> Shop by collection—chips, drinks, cookies, chocolate, and more—or grab a mystery box for a curated adventure. New products are added regularly as we discover fresh imports and seasonal drops.
> 
> Quality & sourcing
> 
> We work with trusted suppliers and inspect inventory on arrival. Product descriptions include origin and weight details whenever available so you know exactly what you are ordering.
> 
> Stay connected
> 
> Sign up for our newsletter in the footer for drops and deals, or follow our journey as we expand collections and store locations.
> 
> Last updated: July 26, 2026. Questions? Contact us.

### [Contact Information](https://exoticsnackscrate.com/contact)

>Contact Information
> 
> Reach our team for orders, product questions, or partnerships.
> 
> Customer support
> 
> Email: contact@exoticsnackscrate.com
> 
> We aim to respond within 1–2 business days. Please include your order number for faster help with shipments or refunds.
> 
> Business hours
> 
> Online orders can be placed 24/7. Support and warehouse operations are generally Monday–Friday, 9:00 AM – 5:00 PM Eastern Time, excluding major U.S. holidays.
> 
> Wholesale & partnerships
> 
> For wholesale inquiries or brand partnerships, email contact@exoticsnackscrate.com with “Wholesale” or “Partnership” in the subject line.
> 
> Last updated: July 26, 2026. Questions? Contact us.

### [Careers](https://exoticsnackscrate.com/careers)

>Careers
> Job Application
> Full name *
> Email Address *
> Phone Number *
> Location *
> Please Select
> Connecticut
> Delaware
> Florida
> Illinois
> Michigan
> Other
> Resume *
> Browse Files
> 
> Drag and drop files here
> 
> Submit

### [Privacy Policy](https://exoticsnackscrate.com/privacy-policy)

>Privacy Policy
> 
> How Exotic Snacks Crate collects, uses, and protects your information.
> 
> Information we collect
> 
> When you create an account, place an order, or contact us, we may collect your name, email address, phone number, shipping address, and payment-related details processed securely through our payment provider (Stripe).
> 
> We also collect technical data such as browser type, device information, and pages visited to improve our website and shopping experience.
> 
> How we use your information
> 
> We use your information to:
> 
> Process and fulfill orders, including shipping and customer support
> Send order confirmations and delivery updates
> Improve our products, website, and marketing (with your consent where required)
> Prevent fraud and maintain the security of our platform
> Sharing your information
> 
> We do not sell your personal information. We share data only with trusted service providers who help us operate our store—such as payment processing, shipping carriers, and cloud hosting—under contracts that require them to protect your data.
> 
> Your choices
> 
> You may update account details from your profile page. You may request access, correction, or deletion of personal data by emailing contact@exoticsnackscrate.com.
> 
> We may update this policy from time to time. The “Last updated” date at the bottom reflects the latest version.
> 
> Last updated: July 26, 2026. Questions? Contact us.

### [Shipping Policy](https://exoticsnackscrate.com/shipping-policy)

>Shipping Policy
> 
> Delivery times, costs, and what to expect when your crate ships.
> 
> Processing time
> 
> Orders are typically processed within 1–3 business days after payment is confirmed. During peak seasons or promotions, processing may take slightly longer.
> 
> Shipping rates & regions
> 
> Shipping is calculated at checkout based on your delivery address and order weight. We currently ship within the United States; international shipping may be added in the future.
> 
> Promotional free-shipping offers, when available, will be shown on the site or in your cart.
> 
> Carriers & tracking
> 
> We use major carriers such as USPS, UPS, and FedEx depending on package size and destination. When your order ships, you will receive a confirmation email with tracking information when available.
> 
> Damaged or lost packages
> 
> If your package arrives damaged or is lost in transit, contact us within 7 days of the delivery date (or expected delivery date) at contact@exoticsnackscrate.com with your order number and photos if applicable. We will work with you on a replacement or refund as described in our Refund Policy.
> 
> Last updated: July 26, 2026. Questions? Contact us.

### [Refund Policy](https://exoticsnackscrate.com/refund-policy)

>Refund Policy
> 
> Returns, refunds, and how we handle order issues.
> 
> Perishable & sealed products
> 
> Many items we sell are food products. For safety and quality, opened or consumed items cannot be returned. Unopened items in resalable condition may be eligible for return within 14 days of delivery, subject to review.
> 
> Order issues
> 
> We will gladly help if:
> 
> Items arrived damaged or leaked in transit
> You received the wrong product or quantity
> Products were expired or clearly unfit for sale at arrival
> How to request a refund
> 
> Email contact@exoticsnackscrate.com with your order number, a brief description of the issue, and photos when helpful. Approved refunds are returned to your original payment method within 5–10 business days after we receive returned items (if applicable) or approve the claim.
> 
> Cancellations
> 
> Orders may be cancelled before they ship. Once an order has shipped, our standard return and refund rules apply.
> 
> Last updated: July 26, 2026. Questions? Contact us.

### [Terms of Service](https://exoticsnackscrate.com/terms-of-service)

>Terms of Service
> 
> Rules for using the Exotic Snacks Crate website and placing orders.
> 
> Using our site
> 
> By accessing exotic-snacks-crate.com and placing orders, you agree to these terms. You must be at least 18 years old (or the age of majority in your state) to purchase from us.
> 
> You are responsible for keeping your account credentials secure and for activity under your account.
> 
> Products & pricing
> 
> We strive to display accurate descriptions and images. Prices and availability may change without notice. We reserve the right to limit quantities or refuse orders that appear fraudulent or erroneous.
> 
> Payment
> 
> Payments are processed securely through Stripe. By submitting payment, you authorize us to charge the total shown at checkout, including applicable taxes and shipping.
> 
> Limitation of liability
> 
> To the fullest extent permitted by law, Exotic Snacks Crate is not liable for indirect or consequential damages arising from use of the site or products. Our total liability for any claim related to an order is limited to the amount you paid for that order.
> 
> Changes
> 
> We may update these terms periodically. Continued use of the site after changes constitutes acceptance of the updated terms.
> 
> Last updated: July 26, 2026. Questions? Contact us.

The careers dialog is client-side. Its public event handler validates and toggles local state without sending the application. The newsletter form has neither a handler nor an external action. No forms were submitted during the audit.

### Original store directory, retained for audit only

- Connecticut
- 2 locations
- Trumbull Mall
- 5065 Main St, Trumbull, CT 06611
- Connecticut Post Mall
- 1201 Boston Post Rd, Milford, CT 06460
- Delaware
- 1 location
- Christiana Mall
- 132 Christiana Mall, Newark, DE 19702
- Florida
- 8 locations
- Florida Mall
- 8001 S Orange Blossom Trl #702, Orlando, FL 32809
- Miami International Mall
- 1455 NW 107th Ave Space 160, Doral, FL 33172
- Sawgrass Mills
- 12801 W Sunrise Blvd, Sunrise, FL 33323
- Aventura Mall
- 19501 Biscayne Blvd, Aventura, FL 33180
- Westfield Brandon
- 459 Brandon Town Center Dr, Brandon, FL 33511
- International Plaza
- 2223 N Westshore Blvd, Tampa, FL 33607
- St Johns Town Center
- 4790 River City Dr, Jacksonville, FL 32246
- Cordova Mall
- 5100 N 9th Ave, Pensacola, FL 32504
- Illinois
- 2 locations
- Water Tower Place
- 835 N Michigan Ave, Chicago, IL 60611
- Woodfield Mall
- 5 Woodfield Mall, Schaumburg, IL 60173
- Michigan
- 1 location
- Somerset Collection
- 2800 W Big Beaver Rd, Troy, MI 48084

The interactive map displays an API-key configuration message in the original. The original addresses are retained here for provenance. Phase 2 excludes all 14 from public output and documents the separately corroborated Riverchase Galleria listing in the [location verification report](location-verification.md).

## Catalog inventory

Prices are USD at audit time. Each product has an image. “Regular” is the source list price; “Displayed” uses the source discount price when present. Product details show no separate country-of-origin or weight fields in the captured DOM. The sole nonempty public description is reproduced after the table.

| Product and original detail link | Collection | Displayed | Regular |
| --- | --- | ---: | ---: |
| [EXTREME SOUR](https://exoticsnackscrate.com/products/extreme-sour) | Pickle Kits | $17.99 | $19.99 |
| [EXOTIC](https://exoticsnackscrate.com/products/exotic) | Pickle Kits | $17.99 | $19.99 |
| [Basic Refreshing Chamoy](https://exoticsnackscrate.com/products/basic-refreshing-chamoy) | Pickle Kits | $17.99 | $19.99 |
| [Cotton Candy](https://exoticsnackscrate.com/products/cotton-candy) | Pickle Kits | $17.99 | $19.99 |
| [PRO REFRESHING CHAMOY](https://exoticsnackscrate.com/products/pro-refreshing-chamoy) | Pickle Kits | $17.99 | $19.99 |
| [SPICY PICKLE KIT](https://exoticsnackscrate.com/products/spicy-pickle-kit) | Pickle Kits | $17.99 | $19.99 |
| [Blue Tsunami](https://exoticsnackscrate.com/products/blue-tsunami) | Pickle Kits | $17.99 | $19.99 |
| [Kitkat CHUNKY ROLO](https://exoticsnackscrate.com/products/kitkat-chunky-rolo) | Kit Kat | $5.99 | $6.99 |
| [Kitkat Cotton candy](https://exoticsnackscrate.com/products/kitkat-cotton-candy) | Kit Kat | $5.99 | $6.99 |
| [Kitkat sweet matcha](https://exoticsnackscrate.com/products/kitkat-sweet-matcha) | Kit Kat | $5.99 | $6.99 |
| [Kitkat COOKIE DOUGH](https://exoticsnackscrate.com/products/kitkat-cookie-dough) | Kit Kat | $6.99 | $7.99 |
| [Kitkat COOKIE N CREME](https://exoticsnackscrate.com/products/kitkat-cookie-n-creme) | Kit Kat | $8.99 | $9.99 |
| [Kitkat THE VILLAIN](https://exoticsnackscrate.com/products/kitkat-the-villain) | Kit Kat | $5.99 | $6.99 |
| [Kitkat PHANTOM FINGERS](https://exoticsnackscrate.com/products/kitkat-phantom-fingers) | Kit Kat | $5.99 | $6.99 |
| [Kitkat latte](https://exoticsnackscrate.com/products/kitkat-latte) | Kit Kat | $5.99 | $6.99 |
| [Kit Kat Milky Bar](https://exoticsnackscrate.com/products/kit-kat-milky-bar) | Kit Kat | $5.99 | $6.99 |
| [Pepero pocky snow almond](https://exoticsnackscrate.com/products/pepero-pocky-snow-almond) | Pocky | $5.99 | $6.99 |
| [Pocky Chocolate](https://exoticsnackscrate.com/products/pocky-chocolate) | Pocky | $5.99 | $6.99 |
| [Pocky Matcha](https://exoticsnackscrate.com/products/pocky-matcha) | Pocky | $5.99 | $6.99 |
| [Pocky Almond Crush](https://exoticsnackscrate.com/products/pocky-almond-crush) | Pocky | $5.99 | $6.99 |
| [Pocky Peanut Butter](https://exoticsnackscrate.com/products/pocky-peanut-butter) | Pocky | $5.99 | $6.99 |
| [Pocky Strawberry](https://exoticsnackscrate.com/products/pocky-strawberry) | Pocky | $5.99 | $6.99 |
| [Pocky Banana](https://exoticsnackscrate.com/products/pocky-banana) | Pocky | $5.99 | $6.99 |
| [Pocky dark double dipped chocolate](https://exoticsnackscrate.com/products/pocky-dark-double-dipped-chocolate) | Pocky | $5.99 | $6.99 |
| [Pocky Mint](https://exoticsnackscrate.com/products/pocky-mint) | Pocky | $5.99 | $6.99 |
| [Pocky cocoa nibs](https://exoticsnackscrate.com/products/pocky-cocoa-nibs) | Pocky | $5.99 | $6.99 |
| [Oreo Double Mint Flavor](https://exoticsnackscrate.com/products/oreo-double-mint-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Strawberry cheesecake flavor](https://exoticsnackscrate.com/products/oreo-strawberry-cheesecake-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Ice Cream Matcha Flavor](https://exoticsnackscrate.com/products/oreo-ice-cream-matcha-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Birthday Cake Flavor](https://exoticsnackscrate.com/products/oreo-birthday-cake-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Vanilla Latte Flavor](https://exoticsnackscrate.com/products/oreo-vanilla-latte-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Remix (Raspberry & Vanilla Flavor )](https://exoticsnackscrate.com/products/oreo-remix-raspberry-vanilla-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Remix (Tiramisu & Vanilla Flavor )](https://exoticsnackscrate.com/products/oreo-remix-tiramisu-vanilla-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Sour Patch kids](https://exoticsnackscrate.com/products/oreo-sour-patch-kids) | Oreo | $7.99 | $8.99 |
| [Oreo Choc'O Brownie Flavor](https://exoticsnackscrate.com/products/oreo-choc-o-brownie-flavor) | Oreo | $7.99 | $8.99 |
| [Oreo Cinnanmon Flavor](https://exoticsnackscrate.com/products/oreo-cinnanmon-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Blueberry and Raspberry Flavor](https://exoticsnackscrate.com/products/oreo-blueberry-and-raspberry-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Grape & Peach Flavor](https://exoticsnackscrate.com/products/oreo-grape-peach-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Strawberry Flavor](https://exoticsnackscrate.com/products/oreo-strawberry-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Peach Flavor](https://exoticsnackscrate.com/products/oreo-peach-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Savory Mushroom flavor](https://exoticsnackscrate.com/products/oreo-savory-mushroom-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Pistachio & Cheese Flavor](https://exoticsnackscrate.com/products/oreo-pistachio-cheese-flavor) | Oreo | $6.99 | $7.99 |
| [Oreo Cheese Flavor](https://exoticsnackscrate.com/products/oreo-cheese-flavor) | Oreo | $6.99 | $7.99 |
| [Pringles Hot Blazin Chicken flavor](https://exoticsnackscrate.com/products/pringles-hot-blazin-chicken-flavor) | Pringles | $10.99 | $12.99 |
| [Pringles Stranger Things Upside Down Bacon](https://exoticsnackscrate.com/products/pringles-stranger-things-upside-down-bacon) | Pringles | $10.99 | $12.99 |
| [Pringles Stranger Things Upside Down Steak](https://exoticsnackscrate.com/products/pringles-stranger-things-upside-down-steak) | Pringles | $10.99 | $12.99 |
| [Pringles Burger King Flame Grilled Steak Flavor](https://exoticsnackscrate.com/products/pringles-burger-king-flame-grilled-steak-flavor) | Pringles | $10.99 | $12.99 |
| [Pringles Burger King Bacon Double Cheese XL Flavor](https://exoticsnackscrate.com/products/pringles-burger-king-bacon-double-cheese-xl-flavor) | Pringles | $10.99 | $12.99 |
| [Pringles Burger King Chicken Royale](https://exoticsnackscrate.com/products/pringles-burger-king-chicken-royale) | Pringles | $10.99 | $12.99 |
| [Pringles Chile & Lime Flavor](https://exoticsnackscrate.com/products/pringles-chile-lime-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Mexican Street Corn Flavor](https://exoticsnackscrate.com/products/pringles-mexican-street-corn-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles All Dressed Flavor](https://exoticsnackscrate.com/products/pringles-all-dressed-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Passport Thai Style Green Curry Flavor](https://exoticsnackscrate.com/products/pringles-passport-thai-style-green-curry-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Ketchup](https://exoticsnackscrate.com/products/pringles-ketchup) | Pringles | $9.99 | $11.99 |
| [Pringles Buffalo Ranch](https://exoticsnackscrate.com/products/pringles-buffalo-ranch) | Pringles | $9.99 | $11.99 |
| [Pringles Passport Chinese Style Sweet & Sticky Wings](https://exoticsnackscrate.com/products/pringles-passport-chinese-style-sweet-sticky-wings) | Pringles | $9.99 | $11.99 |
| [Pringles Street Taco](https://exoticsnackscrate.com/products/pringles-street-taco) | Pringles | $9.99 | $11.99 |
| [Pringles Spicy Hot Pot](https://exoticsnackscrate.com/products/pringles-spicy-hot-pot) | Pringles | $9.99 | $11.99 |
| [Pringles Ketchup Flavor](https://exoticsnackscrate.com/products/pringles-ketchup-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Sweet Chilli Sauce Flavor](https://exoticsnackscrate.com/products/pringles-sweet-chilli-sauce-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Masala Flavor](https://exoticsnackscrate.com/products/pringles-masala-flavor) | Pringles | $9.99 | $11.99 |
| [Pringles Flamin Cheese flavor](https://exoticsnackscrate.com/products/pringles-flamin-cheese-flavor) | Pringles | $10.99 | $12.99 |
| [Monster 3X Energy](https://exoticsnackscrate.com/products/monster-3x-energy) | Drinks | $8.99 | $9.99 |
| [Monster MIXXD Punch](https://exoticsnackscrate.com/products/monster-mixxd-punch) | Drinks | $8.99 | $9.99 |
| [Monster Full Throttle Zero Sugar](https://exoticsnackscrate.com/products/monster-full-throttle-zero-sugar) | Drinks | $8.99 | $9.99 |
| [Monster Pipeline Punch](https://exoticsnackscrate.com/products/monster-pipeline-punch) | Drinks | $7.99 | $8.99 |
| [Monster Ripper Juiced](https://exoticsnackscrate.com/products/monster-ripper-juiced) | Drinks | $8.99 | $9.99 |
| [Monster Nitro Cosmic Peach](https://exoticsnackscrate.com/products/monster-nitro-cosmic-peach) | Drinks | $8.99 | $9.99 |
| [Monster VR 46 THE DOCTOR Zero Sugar](https://exoticsnackscrate.com/products/monster-vr-46-the-doctor-zero-sugar) | Drinks | $8.99 | $9.99 |
| [Monster VR 46 THE DOCTOR](https://exoticsnackscrate.com/products/monster-vr-46-the-doctor) | Drinks | $8.99 | $9.99 |
| [Monster ultra citra zero sugar](https://exoticsnackscrate.com/products/monster-ultra-citra-zero-sugar) | Drinks | $7.99 | $8.99 |
| [Yoghurt Drink Strawberry Flavor](https://exoticsnackscrate.com/products/yoghurt-drink-strawberry-flavor) | Drinks | $7.99 | $8.99 |
| [Yoghurt Drink Mango Flavor](https://exoticsnackscrate.com/products/yoghurt-drink-mango-flavor) | Drinks | $7.99 | $8.99 |
| [7up Low sugar salted Lemon](https://exoticsnackscrate.com/products/7up-low-sugar-salted-lemon) | Drinks | $5.99 | $6.99 |
| [7up Lemon](https://exoticsnackscrate.com/products/7up-lemon) | Drinks | $5.99 | $6.99 |
| [AIR HEADS soda Blue Raspberry](https://exoticsnackscrate.com/products/air-heads-soda-blue-raspberry) | Drinks | $5.99 | $6.49 |
| [AIR HEADS soda STRAWBERRY](https://exoticsnackscrate.com/products/air-heads-soda-strawberry) | Drinks | $5.99 | $6.49 |
| [SNICKERS Flavored Reduced Fat CHOCOLATE MILK](https://exoticsnackscrate.com/products/snickers-flavored-reduced-fat-chocolate-milk) | Drinks | $7.99 | $8.99 |
| [MILKY WAY Reduced Fat CHOCOLATE MILK](https://exoticsnackscrate.com/products/milky-way-reduced-fat-chocolate-milk) | Drinks | $7.99 | $8.99 |
| [Twix Reduced Fat Chocolate Milk](https://exoticsnackscrate.com/products/twix-reduced-fat-chocolate-milk) | Drinks | $7.99 | $8.99 |
| [Pepsi Peach](https://exoticsnackscrate.com/products/pepsi-peach) | Drinks | $5.99 | $6.99 |
| [Pepsi Cola Zero Sugar](https://exoticsnackscrate.com/products/pepsi-cola-zero-sugar) | Drinks | $5.99 | $6.99 |
| [Pepsi Lime Zero Sugar](https://exoticsnackscrate.com/products/pepsi-lime-zero-sugar) | Drinks | $6.99 | $7.99 |
| [Pepsi Bamboo Yuzu](https://exoticsnackscrate.com/products/pepsi-bamboo-yuzu) | Drinks | $5.99 | $6.99 |
| [Pepsi Osmnathus](https://exoticsnackscrate.com/products/pepsi-osmnathus) | Drinks | $5.99 | $6.99 |
| [Sprite Raspberry lemon Zero Sugar](https://exoticsnackscrate.com/products/sprite-raspberry-lemon-zero-sugar) | Drinks | $6.99 | $7.99 |
| [Dr Pepper Cherry Crush](https://exoticsnackscrate.com/products/dr-pepper-cherry-crush) | Drinks | $5.99 | $6.49 |
| [Dr Pepper Cream Swirl](https://exoticsnackscrate.com/products/dr-pepper-cream-swirl) | Drinks | $5.99 | $6.49 |
| [Mirinda Orange](https://exoticsnackscrate.com/products/mirinda-orange) | Drinks | $6.99 | $7.99 |
| [Mirinda Baifeng Peach](https://exoticsnackscrate.com/products/mirinda-baifeng-peach) | Drinks | $6.99 | $7.99 |
| [Mirinda Watermlon](https://exoticsnackscrate.com/products/mirinda-watermlon) | Drinks | $6.99 | $7.99 |
| [Warheads sour Blue Raspberry](https://exoticsnackscrate.com/products/warheads-sour-blue-raspberry) | Drinks | $6.99 | $7.99 |
| [Fanta Grape](https://exoticsnackscrate.com/products/fanta-grape) | Drinks | $5.99 | $6.99 |
| [Canada Dry Black Cherry](https://exoticsnackscrate.com/products/canada-dry-black-cherry) | Drinks | $6.99 | $7.99 |
| [Canada Dry Peach Mango](https://exoticsnackscrate.com/products/canada-dry-peach-mango) | Drinks | $6.99 | $7.99 |
| [Canada Dry Peach Mango zero sugar](https://exoticsnackscrate.com/products/canada-dry-peach-mango-zero-sugar) | Drinks | $5.99 | $6.49 |
| [Fanta Lime](https://exoticsnackscrate.com/products/fanta-lime) | Drinks | $5.99 | $6.99 |
| [Mountain Dew Trolli Cherry lemon](https://exoticsnackscrate.com/products/mountain-dew-trolli-cherry-lemon) | Drinks | $5.99 | $6.49 |
| [Coke Strawberry](https://exoticsnackscrate.com/products/coke-strawberry) | Drinks | $6.99 | $7.99 |
| [Fanta Orange](https://exoticsnackscrate.com/products/fanta-orange) | Drinks | $5.99 | $6.99 |
| [Fanta Greenapple](https://exoticsnackscrate.com/products/fanta-greenapple) | Drinks | $5.99 | $6.99 |
| [Watermelon](https://exoticsnackscrate.com/products/watermelon) | Drinks | $5.99 | $6.99 |
| [Fanta Tropical](https://exoticsnackscrate.com/products/fanta-tropical) | Drinks | $6.99 | $7.99 |
| [Fanta Pineapple](https://exoticsnackscrate.com/products/fanta-pineapple) | Drinks | $6.99 | $7.99 |
| [Fanta lychee](https://exoticsnackscrate.com/products/fanta-lychee) | Drinks | $6.99 | $7.99 |
| [Fanta Peach](https://exoticsnackscrate.com/products/fanta-peach) | Drinks | $6.99 | $7.99 |
| [Canadian Crush Pink Cream Soda](https://exoticsnackscrate.com/products/canadian-crush-pink-cream-soda) | Drinks | $6.99 | $7.99 |
| [Crush Cream Soda Mousse Clear Canadian Soda](https://exoticsnackscrate.com/products/crush-cream-soda-mousse-clear-canadian-soda) | Drinks | $6.99 | $7.99 |
| [Crush Blue Raspberry](https://exoticsnackscrate.com/products/crush-blue-raspberry) | Drinks | $6.99 | $7.99 |
| [Dr Pepper Vanilla Float Btl](https://exoticsnackscrate.com/products/dr-pepper-vanilla-float-btl) | Drinks | $6.99 | $7.99 |
| [Mountian Dew Pitch Black](https://exoticsnackscrate.com/products/mountian-dew-pitch-black) | Drinks | $5.99 | $6.99 |
| [Mountian Dew Super Nova](https://exoticsnackscrate.com/products/mountian-dew-super-nova) | Drinks | $8.99 | $9.99 |
| [Mountian Dew Summer Freeze](https://exoticsnackscrate.com/products/mountian-dew-summer-freeze) | Drinks | $8.99 | $9.99 |
| [Fanta Jasmine Peach](https://exoticsnackscrate.com/products/fanta-jasmine-peach) | Drinks | $6.99 | $7.99 |
| [Dr.pepper Vanilla float](https://exoticsnackscrate.com/products/dr-pepper-vanilla-float) | Drinks | $5.99 | $6.99 |
| [Lays Kobe Beef](https://exoticsnackscrate.com/products/lays-kobe-beef) | Chips | $6.99 | $7.99 |

- **Lays Kobe Beef**. Experience the rich and savory taste of premium Kobe-style steak in every bite. These thick-cut potato chips combine a bold beef flavor with a satisfying crunch, creating a unique snacking experience inspired by Japanese cuisine.

## Creative references

- [MotionSites](https://motionsites.ai/) informed the product-layer motion and how the hero resolves into its next section.
- [Lapa Ninja’s food and drink collection](https://www.lapa.ninja/category/food-drinks/) informed the oversized editorial typography, product-led composition, and pacing from catalog to story. [Cob](https://www.lapa.ninja/post/cobfoods/) was reviewed as a food-brand example.

## Remaining source gaps

A real crate model or opening footage, dedicated category imagery for three collections, current store photos, store hours and telephone numbers, social URLs, actual reviews or FAQs, and a mailing or job-application endpoint were not available in the source. The supplier and country statements above are confined to text the storefront publishes. Unrelated directory data was excluded.
