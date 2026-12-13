# Pranidhya Ayurveda: website

Static site (HTML, CSS, JavaScript). No database, no build step.

## Run locally
```
python -m http.server 5500
```
Open http://localhost:5500 (needs a server, not a double-click, because products load from JSON).

## Structure
| Path | Purpose |
|---|---|
| `index.html`, `shop.html`, `product.html`, `about.html`, `inquiry.html` | Pages |
| `data/products.json` | **All product data.** Shop, product pages, homepage and inquiry dropdown read from this |
| `js/config.js` | Brand name, contact details, WhatsApp number, EmailJS keys |
| `admin/index.html` | Product manager: add/edit/delete products, then download `products.json` |
| `css/style.css`, `js/main.js` | Shared styling, header/footer, helpers |

## Managing products
1. Open `/admin/`, edit products, press **Save changes**.
2. Click **Download products.json** and replace `data/products.json`.
3. Commit and push. The site updates.

## EmailJS (inquiry form)
1. Create an EmailJS account, add an email service (e.g. Gmail) and a template.
2. Template variables: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{product}}`, `{{message}}`. Set "Reply-To" to `{{reply_to}}` and "To email" to the inbox that should receive inquiries.
3. Put the **Public Key**, **Service ID** and **Template ID** in `js/config.js`.

Until these are filled, the form opens the visitor's email app as a fallback.
