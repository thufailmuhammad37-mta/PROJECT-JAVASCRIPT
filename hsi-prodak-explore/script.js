console.log("=== MATERI 5 - CONSUME API ===");


const API_URL = "https://dummyjson.com/products";


const productGrid = document.getElementById("product-grid");
const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const errorMessage = document.getElementById("error-message");
const emptyState = document.getElementById("empty-state");


const resultSummary = document.getElementById("result-summary");


const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const sortSelect = document.getElementById("sort-select");


const resetBtn = document.getElementById("reset-btn");
const reloadBtn = document.getElementById("reload-btn");
const retryBtn = document.getElementById("retry-btn");


const productDialog = document.getElementById("product-dialog");
const dialogClose = document.getElementById("dialog-close");
const dialogContent = document.getElementById("dialog-content");


let products = [];




async function getProducts() {
  try {
    showLoading();


    const response = await fetch(API_URL);


    if (!response.ok) {
      throw new Error("Gagal mengambil data produk");
    }


    const data = await response.json();


    products = data.products;


    getProductCategories();
    applyFilters();


  } catch (error) {
    console.error("Error on getProducts:", error);


    loadingState.hidden = true;
    productGrid.hidden = true;
    emptyState.hidden = true;


    errorState.hidden = false;
    errorMessage.textContent =
      "Gagal mengambil data produk. Coba lagi.";
  }
}




function getProductCategories() {
  const categories = [];


  products.forEach(function(product) {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
  });


  categories.sort();


  categorySelect.innerHTML =
    '<option value="all">Semua kategori</option>';


  categories.forEach(function(category) {
    categorySelect.innerHTML += `
      <option value="${category}">
        ${category}
      </option>
    `;
  });
}




function applyFilters() {
  let filteredProducts = [...products];


  const searchValue = searchInput.value.toLowerCase().trim();
  const categoryValue = categorySelect.value;
  const sortValue = sortSelect.value;




  // Search
  if (searchValue !== "") {
    filteredProducts = filteredProducts.filter(function(product) {
      return product.title.toLowerCase().includes(searchValue);
    });
  }




  // Category
  if (categoryValue !== "all") {
    filteredProducts = filteredProducts.filter(function(product) {
      return product.category === categoryValue;
    });
  }




  // Sorting
  if (sortValue === "price-asc") {
    filteredProducts.sort(function(a, b) {
      return a.price - b.price;
    });
  }


  if (sortValue === "price-desc") {
    filteredProducts.sort(function(a, b) {
      return b.price - a.price;
    });
  }


  if (sortValue === "rating-desc") {
    filteredProducts.sort(function(a, b) {
      return b.rating - a.rating;
    });
  }


  if (sortValue === "name-asc") {
    filteredProducts.sort(function(a, b) {
      return a.title.localeCompare(b.title);
    });
  }




  renderProduct(filteredProducts);


  updateCounter(filteredProducts.length);


  loadingState.hidden = true;
  errorState.hidden = true;


  if (filteredProducts.length === 0) {
    productGrid.hidden = true;
    emptyState.hidden = false;
  } else {
    productGrid.hidden = false;
    emptyState.hidden = true;
  }
}




function renderProduct(dataProducts) {
  productGrid.innerHTML = "";


  dataProducts.forEach(function(dataProduct) {


    const {
      id,
      title,
      price,
      category,
      thumbnail,
      rating
    } = dataProduct;


    productGrid.innerHTML += `
      <article class="product-card">


        <div class="product-image-wrap">
          <img
            class="product-image"
            src="${thumbnail}"
            alt="${title}"
            loading="lazy"
          >
        </div>


        <div class="product-body">


          <span class="product-category">
            ${category}
          </span>


          <h3 class="product-title">
            ${title}
          </h3>


          <div class="product-meta">


            <span class="product-price">
              $${price}
            </span>


            <span class="product-rating">
              ⭐ ${rating}
            </span>


          </div>


          <button
            type="button"
            class="detail-btn"
            data-id="${id}"
          >
            Lihat Detail
          </button>


        </div>


      </article>
    `;
  });
}




function updateCounter(totalShown) {
  resultSummary.textContent =
    `${totalShown} dari ${products.length} product ditampilkan.`;
}




function showLoading() {
  loadingState.hidden = false;
  errorState.hidden = true;
  emptyState.hidden = true;
  productGrid.hidden = true;


  resultSummary.textContent = "Menyiapkan data...";
}




function showProductDetail(id) {
  const product = products.find(function(item) {
    return item.id === Number(id);
  });


  if (!product) {
    return;
  }


  dialogContent.innerHTML = `
    <div class="dialog-detail">


      <div>
        <img
          class="dialog-image"
          src="${product.thumbnail}"
          alt="${product.title}"
        >
      </div>


      <div class="dialog-copy">


        <span class="product-category">
          ${product.category}
        </span>


        <h2>${product.title}</h2>


        <p>
          ${product.description}
        </p>


        <div class="detail-list">


          <div class="detail-row">
            <span>Harga</span>
            <strong>$${product.price}</strong>
          </div>


          <div class="detail-row">
            <span>Rating</span>
            <strong>⭐ ${product.rating}</strong>
          </div>


          <div class="detail-row">
            <span>Stock</span>
            <strong>${product.stock}</strong>
          </div>


          <div class="detail-row">
            <span>Brand</span>
            <strong>${product.brand || "-"}</strong>
          </div>


          <div class="detail-row">
            <span>Kategori</span>
            <strong>${product.category}</strong>
          </div>


        </div>


      </div>


    </div>
  `;


  productDialog.showModal();
}




// Search
searchInput.addEventListener("input", function() {
  applyFilters();
});




// Category
categorySelect.addEventListener("change", function() {
  applyFilters();
});




// Sorting
sortSelect.addEventListener("change", function() {
  applyFilters();
});




// Reset
resetBtn.addEventListener("click", function() {
  searchInput.value = "";
  categorySelect.value = "all";
  sortSelect.value = "default";


  applyFilters();
});




// Reload
reloadBtn.addEventListener("click", function() {
  getProducts();
});




// Retry
retryBtn.addEventListener("click", function() {
  getProducts();
});




// Tombol detail
productGrid.addEventListener("click", function(event) {
  if (event.target.classList.contains("detail-btn")) {
    const id = event.target.dataset.id;


    showProductDetail(id);
  }
});




// Close modal
dialogClose.addEventListener("click", function() {
  productDialog.close();
});




// Klik luar modal
productDialog.addEventListener("click", function(event) {
  if (event.target === productDialog) {
    productDialog.close();
  }
});




// Tombol Escape
productDialog.addEventListener("cancel", function() {
  productDialog.close();
});




// Jalankan pertama kali
getProducts();