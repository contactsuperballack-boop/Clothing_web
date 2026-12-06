# Home of Quality Wears

A static shop: no build step. Open `index.html`, or deploy the folder as it is.

## Before launch
1. Fill in `js/config.js`. Until `whatsapp` or `email` is set, customers cannot order.
2. Check every price and description in `js/products.js`.
3. Use only photos you own or have written permission to use.

## How orders work
The customer checks out, then taps a button that opens WhatsApp (or email) with the order
already written. **They must press send.** Nothing is stored on a server, and no card
payment is taken. Prices come from the customer's browser, so check each total against
your price list before confirming.

## Add or change a product
Edit `js/products.js`; the field guide is at the top of the file.

## Add photos
1. Put the photo in `images/products/`. Portrait (3:4), about 900 x 1200, under 200 KB.
2. Add `img:'images/products/your-file.jpg'` to the product.
3. A photo per colour: `cl:[['Gold','#c9a227','images/products/x-gold.jpg']]`

Products without a photo show a drawing of the item.

| Folder / file | What it holds |
|---|---|
| `js/config.js` | Contact details, delivery fees, home page picks |
| `js/products.js` | The catalogue |
| `js/app.js` | How the shop behaves |
| `css/styles.css` | How it looks |
| `images/banners/` | `hero.jpg` (story block) and `wide.jpg` (wide banner) |
