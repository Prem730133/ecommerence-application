// Product Catalog and Details Handling Script

document.addEventListener("DOMContentLoaded", function() {
    const path = window.location.pathname;

    if (path.includes("products.html")) {
        initProductsCatalog();
    } else if (path.includes("product.html")) {
        initProductDetails();
    }
});

// 1. Catalog Page Functions
function initProductsCatalog() {
    const productGrid = document.querySelector(".product-grid");
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category");

    if (!productGrid) return;

    // Render initial product list
    renderCatalog(window.products);

    // Setup filtering listeners
    function filterProducts() {
        const query = searchInput.value.toLowerCase().trim();
        const selectedCategory = categorySelect.value;

        const filtered = window.products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(query) || 
                                  product.brand.toLowerCase().includes(query) ||
                                  product.category.toLowerCase().includes(query);
            const matchesCategory = selectedCategory === "" || product.category === selectedCategory;
            
            return matchesSearch && matchesCategory;
        });

        renderCatalog(filtered);
    }

    if (searchInput) searchInput.addEventListener("input", filterProducts);
    if (categorySelect) categorySelect.addEventListener("change", filterProducts);
}

function renderCatalog(productList) {
    const productGrid = document.querySelector(".product-grid");
    if (!productGrid) return;

    if (productList.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: white; border-radius: 8px;">
                <h3 style="color: #6c757d;">No products match your search.</h3>
            </div>
        `;
        return;
    }

    let html = "";
    productList.forEach(product => {
        const outOfStockBadge = !product.inStock ? 
            `<span style="position: absolute; top: 10px; right: 10px; background: #dc3545; color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px; font-weight: bold;">Out of Stock</span>` : '';
        
        html += `
            <div class="product-card" style="position: relative; box-shadow: 0 4px 10px rgba(0,0,0,0.08); transition: transform 0.2s;">
                ${outOfStockBadge}
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x220?text=${encodeURIComponent(product.name)}'">
                </a>
                <h3 style="font-size: 16px; margin: 12px 0 6px; height: 44px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${product.name}</h3>
                <p style="color: #198754; font-size: 18px; font-weight: bold; margin-bottom: 12px;">₹${product.price.toLocaleString('en-IN')}</p>
                <div style="display: flex; justify-content: center; gap: 8px;">
                    <a href="product.html?id=${product.id}">
                        <button style="background: #6c757d; color: white; padding: 8px 12px; font-size: 13px;">View</button>
                    </a>
                    ${product.inStock ? 
                        `<button onclick="window.addToCart(${product.id})" style="background: #0d6efd; color: white; padding: 8px 12px; font-size: 13px;">Add to Cart</button>` : 
                        `<button disabled style="background: #e2e3e5; color: #6c757d; cursor: not-allowed; padding: 8px 12px; font-size: 13px;">Sold Out</button>`
                    }
                </div>
            </div>
        `;
    });

    productGrid.innerHTML = html;
}

// 2. Product Details Page Functions
function initProductDetails() {
    // Get product ID from query parameter
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get("id")) || 1; // Default to ID 1

    const product = window.products.find(p => p.id === productId);
    if (!product) {
        document.querySelector(".product-details").innerHTML = `
            <div style="text-align: center; width: 100%; padding: 50px;">
                <h2>Product not found</h2>
                <a href="products.html"><button style="background:#0d6efd; color:white; padding:10px 20px; margin-top:20px;">Back to Products</button></a>
            </div>
        `;
        return;
    }

    // Dynamicize details
    const productImage = document.querySelector(".product-image img");
    if (productImage) {
        productImage.src = product.image;
        productImage.alt = product.name;
        productImage.onerror = function() {
            this.src = `https://via.placeholder.com/400x400?text=${encodeURIComponent(product.name)}`;
        };
    }

    const productInfo = document.querySelector(".product-info");
    if (productInfo) {
        // Set name, price, description, category, brand, stock
        productInfo.querySelector("h1").innerText = product.name;
        productInfo.querySelector("h2").innerText = `₹${product.price.toLocaleString('en-IN')}`;
        
        // Find specific paragraphs or replace dynamic fields
        let pTags = productInfo.querySelectorAll("p");
        if (pTags.length >= 4) {
            pTags[0].innerText = product.description;
            pTags[1].innerHTML = `<strong>Category:</strong> ${product.category}`;
            pTags[2].innerHTML = `<strong>Brand:</strong> ${product.brand}`;
            pTags[3].innerHTML = `<strong>Availability:</strong> <span style="color: ${product.inStock ? '#198754' : '#dc3545'}; font-weight: bold;">${product.inStock ? 'In Stock' : 'Out of Stock'}</span>`;
        }

        // Setup add to cart and buy now click handlers
        const buttons = productInfo.querySelectorAll("button");
        if (buttons.length >= 2) {
            const addBtn = buttons[0];
            const buyBtn = buttons[1];

            if (!product.inStock) {
                addBtn.disabled = true;
                addBtn.style.background = "#e2e3e5";
                addBtn.style.color = "#6c757d";
                addBtn.style.cursor = "not-allowed";
                addBtn.innerText = "Sold Out";

                buyBtn.disabled = true;
                buyBtn.style.background = "#e2e3e5";
                buyBtn.style.color = "#6c757d";
                buyBtn.style.cursor = "not-allowed";
                buyBtn.innerText = "Sold Out";
            } else {
                addBtn.onclick = function() {
                    const qtyInput = document.getElementById("quantity");
                    const qty = parseInt(qtyInput.value) || 1;
                    window.addToCart(product.id, qty);
                };

                buyBtn.onclick = function() {
                    const qtyInput = document.getElementById("quantity");
                    const qty = parseInt(qtyInput.value) || 1;
                    window.addToCart(product.id, qty);
                    setTimeout(() => {
                        window.location.href = "cart.html";
                    }, 300);
                };
            }
        }
    }

    // Dynamicize specifications table
    const specTable = document.querySelector(".product-specifications table");
    if (specTable) {
        let specHtml = "";
        for (const [key, value] of Object.entries(product.specifications)) {
            specHtml += `
                <tr>
                    <th>${key}</th>
                    <td>${value}</td>
                </tr>
            `;
        }
        specTable.innerHTML = specHtml;
    }

    // Dynamicize related products (4 items from same category, excluding current product)
    const relatedGrid = document.querySelector(".related-products .product-grid");
    if (relatedGrid) {
        const related = window.products
            .filter(p => p.category === product.category && p.id !== product.id)
            .slice(0, 4);

        if (related.length === 0) {
            document.querySelector(".related-products").style.display = "none";
        } else {
            let relatedHtml = "";
            related.forEach(item => {
                relatedHtml += `
                    <div class="product-card" style="box-shadow: 0 2px 6px rgba(0,0,0,0.06);">
                        <a href="product.html?id=${item.id}">
                            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/200x180?text=${encodeURIComponent(item.name)}'" style="height: 150px; object-fit: contain; margin: 0 auto 10px;">
                        </a>
                        <h4 style="font-size: 14px; margin: 8px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</h4>
                        <p style="color: #198754; font-size: 16px; font-weight: bold; margin-bottom: 8px;">₹${item.price.toLocaleString('en-IN')}</p>
                        <a href="product.html?id=${item.id}">
                            <button style="background: #0d6efd; color: white; padding: 6px 12px; font-size: 12px; width: 100%;">View Details</button>
                        </a>
                    </div>
                `;
            });
            relatedGrid.innerHTML = relatedHtml;
        }
    }
}