/* ==========================================================
   KAVPS CON — INVENTORY  (edit this file on GitHub to update the shop)
   ----------------------------------------------------------
   price : in Leones (SLE, new Leones). Use 0 to show "Request a quote".
   stock : number of items available. Use null for "made to order" (no limit).
           Set stock to 0 to mark an item "Out of stock".
   category must be one of the names in CATEGORIES below.
   image : file inside assets/products/
   ⚠ PRICES AND STOCK BELOW ARE PLACEHOLDERS — replace with your real ones.
   ========================================================== */
const CATEGORIES = ["Sofas & Chairs","Dining","Tables","Dressers & Mirrors","Office","Storage & Bar","Kitchen","Institutions"];

const PRODUCTS = [
 {id:"sofa-white-sectional",name:"White Sectional Lounge Sofa",category:"Sofas & Chairs",type:"Imported",price:32000,stock:3,image:"white-sectional-sofa.jpg",desc:"Soft modular sectional in cream bouclé finish with side tables."},
 {id:"sofa-nesting-set",name:"Living Room Sofa + Nesting Tables",category:"Sofas & Chairs",type:"Imported",price:26000,stock:4,image:"sofa-nesting-tables.jpg",desc:"Cream 3-seater sofa with glass and black-metal nesting coffee tables."},
 {id:"chair-boucle",name:"Bouclé Accent Chair",category:"Sofas & Chairs",type:"Imported",price:4500,stock:10,image:"boucle-accent-chair.jpg",desc:"Cosy rounded chair with black legs — a refined touch for any room."},
 {id:"dining-oval-wood",name:"Oval Dining Table with Chairs",category:"Dining",type:"Made to order",price:15000,stock:null,image:"oval-dining-set.jpg",desc:"Solid wood oval table with cushioned dining chairs."},
 {id:"dining-oval-modern",name:"Modern Oval Dining Set",category:"Dining",type:"Imported",price:18500,stock:2,image:"oval-dining-table.jpg",desc:"Light oak oval table with curved cream-and-walnut chairs."},
 {id:"dining-glass-gold",name:"Glass & Gold Dining Set",category:"Dining",type:"Imported",price:16500,stock:3,image:"glass-gold-dining-set.jpg",desc:"Glass-top table with gold legs and upholstered chairs."},
 {id:"dining-glass-white",name:"Glass Dining Table & Chairs",category:"Dining",type:"Imported",price:14500,stock:3,image:"glass-dining-mirrors.jpg",desc:"Glass-top table with white base and soft cream chairs."},
 {id:"table-liftop",name:"Lift-Top Coffee Table with Stools",category:"Tables",type:"Imported",price:7500,stock:5,image:"lift-top-coffee-table.jpg",desc:"Marble-look round table that lifts up, with hidden storage and stools."},
 {id:"table-fluted",name:"Round Fluted Coffee Table",category:"Tables",type:"Made to order",price:6000,stock:null,image:"round-fluted-coffee-table.jpg",desc:"Solid wood round coffee table with fluted pedestal base."},
 {id:"dresser-wood",name:"Wooden Dressing Table with Stool",category:"Dressers & Mirrors",type:"Made to order",price:8500,stock:null,image:"wooden-dressing-table.jpg",desc:"Natural wood vanity with drawers, arched mirror and cushioned stool."},
 {id:"dresser-led",name:"LED Mirror Vanity Dresser",category:"Dressers & Mirrors",type:"Made to order",price:12000,stock:null,image:"led-vanity-dresser.jpg",desc:"Cream vanity with drawers, pouf and backlit organic-shape mirror."},
 {id:"mirror-led",name:"LED Organic Wall Mirror",category:"Dressers & Mirrors",type:"Imported",price:3500,stock:8,image:"led-organic-mirror.jpg",desc:"Full-length backlit mirror with a soft organic shape."},
 {id:"office-workstation",name:"4-Person Office Workstation",category:"Office",type:"Made to order",price:22000,stock:null,image:"office-workstation-4.jpg",desc:"Cross-shaped workstation with dividers and drawers, chairs available."},
 {id:"office-desk",name:"Executive Office Desk & Chair",category:"Office",type:"Imported",price:9500,stock:4,image:"executive-office-desk.jpg",desc:"Wood and black desk with drawers, plus ergonomic mesh chair."},
 {id:"office-boardroom",name:"Boardroom Conference Table",category:"Office",type:"Made to order",price:28000,stock:null,image:"boardroom-table.jpg",desc:"Large conference table with cable port; leather chairs available."},
 {id:"bar-wine-rack",name:"Wall-Mounted Bar & Wine Rack",category:"Storage & Bar",type:"Imported",price:2800,stock:12,image:"wall-bar-wine-rack.jpg",desc:"White wall shelf with bottle holders, glass racks and BAR light sign."},
 {id:"kitchen-island",name:"Fitted Kitchen with Island",category:"Kitchen",type:"Made to order",price:0,stock:null,image:"kitchen-island.jpg",desc:"Custom fitted kitchen with island and bar stools. Priced by size."},
 {id:"school-tables",name:"Training Tables with Benches",category:"Institutions",type:"Made to order",price:3800,stock:null,image:"training-tables-benches.jpg",desc:"Strong wood-top and steel-frame tables with benches for schools and training rooms."},
 {id:"library-furniture",name:"Library Shelving & Seating",category:"Institutions",type:"Made to order",price:0,stock:null,image:"library-furniture.jpg",desc:"Curved bookshelves, reading nooks and seating. Priced by project."}
];
