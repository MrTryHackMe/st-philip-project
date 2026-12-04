const PRODUCTS = [
{ id: 1, name: "Crossed Tees", category: "Shirts", price: 18,
hue: 24, featured: true, description: "Nice affordable shirts" },
{ id: 2, name: "Linen Tea Towel Set", category: "Kitchen", price: 22,
hue: 140, featured: false, description: "Set of three, stonewashed for softness." },
{ id: 3, name: "Oak Serving Board", category: "Kitchen", price: 45,
hue: 32, featured: true, description: "Solid oak, finished with food-safe oil." },
{ id: 4, name: "Cast Iron Skillet", category: "Kitchen", price: 58,
hue: 210, featured: false, description: "Pre-seasoned 26cm pan for every hob." },
{ id: 5, name: "Wool Throw Blanket", category: "Living", price: 89,
hue: 10, featured: true, description: "Merino blend, 130 × 170cm." },
{ id: 6, name: "Ceramic Table Lamp", category: "Living", price: 120,
hue: 45, featured: false, description: "Warm textured base with a linen shade." },
{ id: 7, name: "Rattan Basket", category: "Living", price: 34,
hue: 38, featured: false, description: "Handwoven storage for blankets or toys." },
{ id: 8, name: "Soy Wax Candle", category: "Living", price: 26,
hue: 330, featured: true, description: "Fig & cedar scent, 45 hour burn time." },
{ id: 9, name: "Cotton Bath Towel", category: "Bath", price: 29,
hue: 190, featured: false, description: "600gsm Turkish cotton, quick drying." },
{ id: 10, name: "Marble Soap Dish", category: "Bath", price: 19,
hue: 260, featured: false, description: "Polished marble with drainage grooves." },
{ id: 11, name: "Bamboo Bath Mat", category: "Bath", price: 38,
hue: 90, featured: false, description: "Slatted, water resistant and fold￾away." },
{ id: 12, name: "Terracotta Planter", category: "Garden", price: 32,
hue: 16, featured: false, description: "Unglazed 20cm pot with saucer." },
{ id: 13, name: "Brass Watering Can", category: "Garden", price: 64,
hue: 50, featured: true, description: "Long spout for precise indoor watering." },
{ id: 14, name: "Herb Seed Kit", category: "Garden", price: 15,
hue: 110, featured: false, description: "Basil, thyme, parsley and chives."
},

];
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) {
return "$" + n.toFixed(2);
}
// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
if (p.image) {
return `<img src="${shirt1.jpg}" alt="${Shirts}" loading="lazy">`;
}
return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
return `
<article class="card">
<div class="card-media">${productMedia(p)}</div>
<div class="card-body">
<p class="card-cat">${p.category}</p>
<h3 class="card-title">${p.name}</h3>
<p class="card-desc">${p.description}</p>
<div class="card-foot">
<span class="price">${formatPrice(p.price)}</span>
<button class="btn btn-small" data-add="${p.id}">Add to
cart</button>
</div>
</div>
</article>`;
}
