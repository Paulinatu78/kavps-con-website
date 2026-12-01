KAVPS CON WEBSITE

HOW TO UPDATE THE SHOP
- Open products.js (on GitHub: click the file, then the pencil icon).
- Each product has: name, category, type, price (in Leones), stock, image, desc.
- price: 0  = shows "Request a quote".
- stock: a number = items available (customers cannot order more than that);
         0 = Out of stock;  null = made to order (no limit).
- To add a photo: upload it to assets/products/ and put its file name in "image".
- PRICES AND STOCK ARE CURRENTLY PLACEHOLDERS - please replace them.

WHATSAPP NUMBER: +232 99 803 229 (set in script.js, and shown in index.html).

HOW ORDERS WORK
Customers fill the basket + checkout form; the order opens in WhatsApp,
pre-filled, addressed to your number. You confirm stock, delivery and payment there.
Stock is NOT reduced automatically (no server) - edit the number in products.js
after each sale.

PUBLISH FREE ON GITHUB
Upload all files to a repository -> Settings -> Pages -> Deploy from branch "main" / root.
