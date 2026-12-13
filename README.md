# Pranidhya Ayurveda: website

Static site (HTML, CSS, JavaScript). No server, no database, no build step.

## Run locally
```
python -m http.server 5500
```
Open http://localhost:5500 (a server is needed because data loads from JSON).

## Structure
| Path | Purpose |
|---|---|
| `index.html`, `shop.html`, `product.html`, `about.html`, `inquiry.html`, `checkout.html` | Pages |
| `data/products.json` | Published product list |
| `data/reviews.json` | Homepage guest reviews (currently **sample** reviews, marked `"sample": true`) |
| `js/config.js` | Brand details, WhatsApp number, EmailJS keys, admin login hash |
| `js/store.js` | Cart / orders / products storage (browser localStorage) |
| `admin/index.html` | Admin panel: Products (add, edit, stock on/off) and Orders (status) |

## Admin
Open `/admin/`. Demo login: user `admin`, password in `js/config.js` (stored as a SHA-256 hash).
This protection is for demos only: anyone can read the page source. Use a real backend before going live.

## Important: how data is stored
Products edited in admin, the cart and orders are saved **in the browser they were made in**.
- To publish product changes to every visitor: admin → **Download products.json** → replace `data/products.json` → push.
- Orders reach the store owner by **email** (EmailJS). The admin Orders tab only shows orders placed on the same browser.
- For a shared admin and orders list across devices, a hosted database is needed (e.g. Firebase). `js/store.js` is the only file to swap.

## EmailJS (inquiry + order emails)
1. Create a free EmailJS account and add an email service (e.g. Gmail).
2. Create two templates, with **To email** = `care@pranidhyaayurveda.com` and **Reply-To** = `{{reply_to}}`:
   - **Inquiry** variables: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{product}}`, `{{message}}`
   - **New order** variables: `{{order_id}}`, `{{customer_name}}`, `{{customer_email}}`, `{{customer_phone}}`, `{{address}}`, `{{items}}`, `{{total}}`, `{{payment}}`, `{{note}}`
3. Put Public Key, Service ID, `templateId` (inquiry) and `orderTemplateId` (orders) in `js/config.js`.
4. In EmailJS, restrict allowed domains to the live site.

Until configured: inquiries open the visitor's email app, and orders are saved but flagged "Email not sent" in admin.
