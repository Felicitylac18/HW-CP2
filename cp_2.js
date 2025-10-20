// Endpoint
const API_URL = 'https://www.course-api.com/javascript-store-products';

/**
 * Safely extract common fields from this API (handles minor shape differences).
 */
function getName(p) {
  // possible shapes: p.name, p.fields?.name
  return p?.name ?? p?.fields?.name ?? 'Unnamed Product';
}
function getPrice(p) {
  // API often returns price in cents on p.price or p.fields?.price
  const raw = p?.price ?? p?.fields?.price ?? 0;
  const dollars = typeof raw === 'number' ? raw / 100 : Number(raw) / 100 || 0;
  return dollars;
}
function getImageUrl(p) {
  // Common shapes: p.image?.[0]?.url or p.fields?.image?.[0]?.url or p.image?.url
  const img =
    p?.image?.[0]?.url ||
    p?.fields?.image?.[0]?.url ||
    p?.image?.url ||
    p?.fields?.image?.url ||
    '';
  return img || 'https://via.placeholder.com/600x450?text=No+Image';
}

/**
 * Step 3: fetchProductsThen()
 * Use fetch + .then() chain, log product names, catch errors
 */
function fetchProductsThen() {
  fetch(API_URL)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      // Log each product name
      data.forEach((p) => console.log(getName(p)));
      // (No display here; async version will render)
    })
    .catch((err) => {
      console.error('fetchProductsThen error:', err);
    });
}

/**
 * Step 4: fetchProductsAsync()
 * Use async/await and try/catch; pass results to displayProducts(products);
 * call handleError(error) if the fetch fails.
 */
async function fetchProductsAsync() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const products = await res.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}

/**
 * Step 5: displayProducts(products)
 * - Select #product-container
 * - Loop through first 5 products
 * - Create and append product name, image, and price
 */
function displayProducts(products) {
  const container = document.getElementById('product-container');
  if (!container) return;

  container.innerHTML = ''; // clear

  products.slice(0, 5).forEach((p) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.className = 'product-img';
    img.src = getImageUrl(p);
    img.alt = getName(p);

    const body = document.createElement('div');
    body.className = 'product-body';

    const nameEl = document.createElement('h3');
    nameEl.className = 'product-name';
    nameEl.textContent = getName(p);

    const priceEl = document.createElement('p');
    priceEl.className = 'product-price';
    priceEl.textContent = new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(getPrice(p));

    body.appendChild(nameEl);
    body.appendChild(priceEl);

    card.appendChild(img);
    card.appendChild(body);

    container.appendChild(card);
  });
}

/**
 * Step 6: handleError(error)
 * - Log a clear message
 */
function handleError(error) {
  console.error(`An error occurred: ${error?.message || error}`);
  const container = document.getElementById('product-container');
  if (container) {
    const note = document.createElement('p');
    note.className = 'note';
    note.textContent = 'Unable to load products. Please try again later.';
    container.innerHTML = '';
    container.appendChild(note);
  }
}

/**
 * Step 7: Call both functions
 */
fetchProductsThen();
fetchProductsAsync();
