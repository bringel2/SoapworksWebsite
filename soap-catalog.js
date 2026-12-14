// Shared catalog for products.html and soap-menu.html.
// Edit product details here so both pages stay in sync.
const SOAP_PRODUCTS = [
  {
    "name": "Harvest Cider",
    "image": "assets/soap-harvest_cider.jpg",
    "alt": "Harvest Cider soap",
    "description": "Warm apple cider and cinnamon with sugared donuts, vanilla, and a touch of tonka.",
    "price": "$10"
  },
  {
    "name": "Mistletoe Musk",
    "image": "assets/soap-mistletoe_musk.jpg",
    "alt": "Mistletoe Musk soap",
    "description": "Fresh pine needles and white birch with bright citrus, cedarwood, and warm tonka.",
    "price": "$10"
  },
  {
    "name": "Sandy Cheeks",
    "image": "assets/soap-sandy_cheeks.jpg",
    "alt": "Sandy Cheeks soap",
    "description": "Salty sea spray, bright mandarin, and soft jasmine over sun-warmed sand.",
    "price": "$10"
  },
  {
    "name": "Freshwater Rapids",
    "image": "assets/soap-freshwater_rapids.jpg",
    "alt": "Freshwater Rapids soap",
    "description": "Fresh water, crisp air, and citrus for a clean, waterfall-bright bar.",
    "price": "$10"
  },
  {
    "name": "Bay Rum",
    "image": "assets/soap-bay_rum.jpg",
    "alt": "Bay Rum soap",
    "description": "Warm rum, citrus, jasmine, and hearty spice with a classic aftershave feel.",
    "price": "$10"
  },
  {
    "name": "Beach Bum",
    "image": "assets/soap-beach_bum.jpg",
    "alt": "Beach Bum soap",
    "description": "Juicy peach, strawberry, and honeydew with cherries, creamy vanilla, and sandalwood.",
    "price": "$10"
  },
  {
    "name": "Bourbon Wood",
    "image": "assets/soap-bourbon_wood.jpg",
    "alt": "Bourbon Wood soap",
    "description": "Rich bourbon, charred oak, and vanilla with cozy whiskey-barrel warmth.",
    "price": "$10"
  },
  {
    "name": "Calacatta",
    "image": "assets/soap-calacatta.jpg",
    "alt": "Calacatta soap",
    "description": "Cooling aquatic notes, soothing aloe vera, and clean green florals.",
    "price": "$10"
  },
  {
    "name": "Citrus Sun",
    "image": "assets/soap-citrus_sun.jpg",
    "alt": "Citrus Sun soap",
    "description": "Sparkling citrus and yuzu with mint, amber, and soft hinoki woods.",
    "price": "$10"
  },
  {
    "name": "Summer Melon",
    "image": "assets/soap-horseshoe_melon.jpg",
    "alt": "Summer Melon soap",
    "description": "Fresh watermelon with the cool sweetness of a summer slice.",
    "price": "$10"
  },
  {
    "name": "Just Soap",
    "image": "assets/soap-just_soap.jpg",
    "alt": "Just Soap",
    "description": "Unscented and straightforward for a simple everyday clean.",
    "price": "$10"
  },
  {
    "name": "Oat Milk & Honey",
    "image": "assets/soap_oat_milk_and_honey.jpg",
    "alt": "Oat Milk and Honey soap",
    "description": "Warm oatmeal and sweet milk over honey, vanilla bean, musk, and almond.",
    "price": "$10"
  },
  {
    "name": "Prairie Sage",
    "image": "assets/soap-sage_and_sunlight.jpg",
    "alt": "Prairie Sage soap",
    "description": "Crisp cypress, calming lavender, and sage like a warm mountain breeze.",
    "price": "$10"
  },
  {
    "name": "Sea Salt Bloom",
    "image": "assets/soap-sea_salt_bloom.jpg",
    "alt": "Sea Salt Bloom soap",
    "description": "Tropical orchid, jasmine, white musk, sea salt, ozone, and soft tonka.",
    "price": "$10"
  },
  {
    "name": "Timber",
    "image": "assets/soap-timber.jpg",
    "alt": "Timber soap",
    "description": "Fresh pine, smoke, and citrus zest for a rugged woodsy bar.",
    "price": "$10"
  }
];

// Add exact product names here to mark soaps out of stock on both pages.
const OUT_OF_STOCK_PRODUCTS = ['Bourbon Wood', 'Calacatta', 'Oat Milk & Honey'];

// Add exact product names here to feature best sellers on both pages.
const BEST_SELLER_PRODUCTS = ['Timber', 'Freshwater Rapids', 'Oat Milk & Honey'];

(() => {
  const grid = document.querySelector('[data-soap-catalog]');
  if (!grid) return;
  const menuOnly = grid.dataset.soapCatalog === 'menu';
  const normalize = (value) => value.trim().toLowerCase().replace(/\s+/g, ' ');
  const outOfStock = new Set(OUT_OF_STOCK_PRODUCTS.map(normalize));
  const bestSellers = new Set(BEST_SELLER_PRODUCTS.map(normalize));
  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  // Keep the shared catalog order within each group and on the products page.
  const products = menuOnly
    ? [
        ...SOAP_PRODUCTS.filter((product) => bestSellers.has(normalize(product.name))),
        ...SOAP_PRODUCTS.filter((product) => !bestSellers.has(normalize(product.name)))
      ]
    : SOAP_PRODUCTS;

  grid.innerHTML = products.map((product) => {
    const soldOut = outOfStock.has(normalize(product.name));
    const bestSellerLabel = bestSellers.has(normalize(product.name))
      ? '<span class="absolute right-0 top-0 h-20 w-20 bg-[#c7dce5]/75 text-[#294653]" style="clip-path: polygon(0 0, 100% 0, 100% 100%);"><span class="absolute -right-5 top-5 w-24 rotate-45 whitespace-nowrap text-center text-xs font-semibold">Best Seller</span></span>'
      : '';
    const stockLabel = soldOut
      ? '<p class="mt-3 inline-block rounded-full border border-amber-200 bg-amber-100 px-3 py-1 text-xs font-semibold text-black">Out of stock</p>'
      : '';
    const actions = menuOnly ? '' : `
      <div class="mt-4 flex gap-3">
        ${soldOut
          ? '<span class="flex-1 cursor-not-allowed text-center px-4 py-2 rounded-xl bg-amber-100 text-black text-sm font-medium" aria-disabled="true">Out of stock</span>'
          : '<a class="flex-1 text-center px-4 py-2 rounded-xl bg-zinc-900 text-white text-sm hover:bg-zinc-800" href="contact.html">Buy</a>'}
        <a class="px-4 py-2 rounded-xl border border-zinc-300 text-sm hover:bg-zinc-50" href="mailto:heartlandsoapworks.shop@gmail.com">Email us</a>
      </div>`;
    return `
      <article class="rounded-2xl border border-zinc-200 p-5 hover:shadow-sm transition${soldOut ? ' bg-zinc-50' : ''}"${soldOut ? ' data-stock-status="out-of-stock"' : ''}>
        <div class="relative aspect-square rounded-xl bg-zinc-50 border border-zinc-200 overflow-hidden">
          <img src="${escape(product.image)}" alt="${escape(product.alt)}" class="h-full w-full object-cover" />
          ${bestSellerLabel}
        </div>
        <div class="mt-4 flex items-start justify-between gap-4">
          <div class="min-w-0">
            <h2 class="font-medium">${escape(product.name)}</h2>
            <p class="text-sm text-zinc-600">${escape(product.description)}</p>
          </div>
          <div class="shrink-0 text-sm font-medium">${escape(product.price)}</div>
        </div>
        ${stockLabel}
        ${actions}
      </article>`;
  }).join('');
})();
