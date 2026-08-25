const products = [
  {
    id: 1,
    name: "Gta",
    price: 549,
    category: "Action",
    image: "img/Gta.jpg"
  },
  {
    id: 2,
    name: "Call of Duty",
    price: 259,
    category: "Shooting",
    image: "img/dul.png"
  },
  {
    id: 3,
    name: "AKR",
    price: 349,
    category: "Adventure",
    image: "img/aka.jpg"
  },
  {
    id: 4,
    name: "Goose Goose Duck",
    price: 29,
    category: "Flash Sale",
    image: "img/duck.jpg"
  },
  {
    id: 5,
    name: "Destiny 2",
    price: 159,
    category: "Shooting",
    image: "img/dis.jpg"
  },
  {
    id: 6,
    name: "The Backrooms",
    price: 49,
    category: "Flash Sale",
    image: "img/black.jpg"
  },
  {
    id: 7,
    name: "Marvel Rivals",
    price: 79,
    category: "Shooting",
    image: "img/mia.jpg"
  },
  {
    id: 8,
    name: "The last of US",
    price: 549,
    category: "Adventure",
    image: "img/last.webp"
  },
   {
    id: 9,
    name: "Hollow Knight",
    price: 149,
    category: "Adventure",
    image: "img/Silk.jpg"
  },
   {
    id: 10,
    name: "god of war ragnarok",
    price: 1549,
    category: "Action",
    image: "img/rak.jpg"
  },
   {
    id: 11,
    name: "Spider Man 2",
    price: 1149,
    category: "Action",
    image: "img/spi.avif"
  },
   {
    id: 12,
    name: "Resident Evil",
    price: 149,
    category: "Flash Sale",
    image: "img/res.avif"
  },
];


let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCategory = "ทั้งหมด";
let keyword = "";


function renderProducts(data) {
  const productDiv = document.getElementById("products");
  productDiv.innerHTML = "";
  if (data.length === 0) {
    productDiv.innerHTML = `
      <h2 style="grid-column:1/-1;text-align:center;">
      ไม่พบสินค้า
      </h2>
    `;
    return;
  }


  data.forEach(product => {
    productDiv.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">
          ${product.price.toLocaleString()} บาท
        </p>
        <button onclick="addToCart(${product.id})">
          เพิ่มลงตะกร้า
        </button>
      </div>
    `;
  });
}


function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
    <div class="cart-item">
        <div class="cart-info">
            <img src="${item.image}" width="60">
            <div>
                <strong>${item.name}</strong>
                <br>
                ${item.price.toLocaleString()} บาท
            </div>
        </div>
        <div>
            <button class="qty-btn"
            onclick="changeQty(${item.id},-1)">
            -
            </button>


            <span>${item.qty}</span>
            <button class="qty-btn"
            onclick="changeQty(${item.id},1)">
            +
            </button>


            <button class="qty-btn remove"
            onclick="removeItem(${item.id})">
            ×
            </button>
        </div>
    </div>
    `;
  });


  document.getElementById("total-price").innerText =
    total.toLocaleString();
  document.getElementById("cart-count").innerText =
    cart.reduce((sum, item) => sum + item.qty, 0);
  localStorage.setItem("cart", JSON.stringify(cart));


}


function changeQty(id, value) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.qty += value;
  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== id);
  }
  updateCart();
}


function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}


function filterProducts(category) {
  currentCategory = category;
  applyFilter();
}


function applyFilter() {
  let data = [...products];
  if (currentCategory !== "ทั้งหมด") {
    data = data.filter(
      p => p.category === currentCategory
    );
  }


  if (keyword !== "") {
    data = data.filter(
      p => p.name.toLowerCase().includes(keyword)
    );
  }
  renderProducts(data);
}


document
.getElementById("search")
.addEventListener("keyup", function(e){
  keyword = e.target.value.toLowerCase();
  applyFilter();
});


updateCart();
renderProducts(products);


