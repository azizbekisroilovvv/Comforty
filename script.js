var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});



const current = document.getElementById("currentLang");
const list = document.getElementById("langList");

current.addEventListener("click", function (e) {
  e.stopPropagation();
  list.classList.toggle("show");
});

function selectLang(lang) {
  current.innerText = lang;
  list.classList.remove("show");
}

document.addEventListener("click", function () {
  list.classList.remove("show");
});

const catBtn = document.getElementById("catBtn");
const catPreview = document.getElementById("catPreview");

catBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  catPreview.classList.toggle("show");
});

document.addEventListener("click", () => {
  catPreview.classList.remove("show");
});

const btn = document.getElementById("subscribeBtn");
const emailInput = document.getElementById("emailInput");
const toast = document.getElementById("toast");

btn.addEventListener("click", () => {
  const email = emailInput.value.trim();

  if (email.endsWith("@gmail.com")) {
    showToast("Sizning emailingiz qabul qilindi ✅", "success");
    emailInput.value = "";
  } else {
    showToast("Qaytadan urinib ko‘ring ❌", "error");
  }
});

function showToast(message, type) {
  toast.innerText = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

// sign icon bosilganda
document.querySelector(".sign").addEventListener("click", () => {
  document.getElementById("signupOverlay").classList.remove("hidden");
});

// orqa fon bosilsa yopiladi
document.getElementById("signupOverlay").addEventListener("click", (e) => {
  if (e.target.id === "signupOverlay") {
    e.target.classList.add("hidden");
  }
});






function resetForm() {
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("msg").innerText = "";
}

function signup() {
  const emailInput = document.getElementById("email");
  const passInput = document.getElementById("password");
  const msg = document.getElementById("msg");

  const email = emailInput.value.trim();
  const pass = passInput.value.trim();

  if (!email && !pass) {
    showError("Siz hech narsa kiritmadingiz");
    return;
  }

  if (email.endsWith("@gmail.com") && pass.length >= 8) {
    msg.innerText = "✅ Siz ro‘yxatdan o‘tdingiz";
    msg.style.color = "green";

    setTimeout(() => {
      resetForm();
      autoClose();
    }, 3000);
  } else {
    showError("❌ Qaytadan urinib ko‘ring");
  }
}


function showError(text) {
  const msg = document.getElementById("msg");

  msg.innerText = text;
  msg.style.color = "red";

  setTimeout(() => {
    resetForm();
  }, 1000);
}

function resetForm() {
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("msg").innerText = "";
}

function autoClose() {
  const overlay = document.getElementById("signupOverlay");

  // animatsiya boshlanadi
  overlay.classList.add("closing");

  // animatsiya tugagach yashiriladi
  setTimeout(() => {
    overlay.classList.add("hidden");
    overlay.classList.remove("closing");
  }, 3000);
}





const cartCounter = document.querySelector(".bought");
const cartButtons = document.querySelectorAll(".cart-btn, .cart");
const cartDropdown = document.querySelector("#cartItems ul");
const cartConta = document.querySelector(".cart-conta");
const cartContainer = document.querySelector("#cartItems");

let cartCount = 0;

cartConta.addEventListener("click", (e) => {
    e.stopPropagation();
    cartContainer.classList.toggle("show");
});

cartButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.stopPropagation();

        const productCard = button.closest(".product-card, .cards");
        const productName = productCard.querySelector("h4").textContent;
        const productPrice = productCard.querySelector(".price") ? productCard.querySelector(".price").textContent : "$0";
        const productImage = productCard.querySelector("img").src;

        cartCount++;
        cartCounter.textContent = cartCount;

        // Dropdownga item qo'shish
        const li = document.createElement("li");

        li.innerHTML = `
            <img src="${productImage}" alt="${productName}">
            <div class="item-info">
                <span>${productName}</span>
                <span>${productPrice}</span>
            </div>
            <button class="remove-btn">X</button>
        `;

        // X tugmasi bilan o'chirish
  li.querySelector(".remove-btn").addEventListener("click", (e) => {
    e.stopPropagation(); // cart yopilib ketmasin

    li.remove();
    cartCount--;

    if (cartCount < 0) cartCount = 0;
    cartCounter.textContent = cartCount;

    // ✅ agar oxirgi item o‘chgan bo‘lsa → cart yopiladi
    if (cartCount === 0) {
        cartContainer.classList.remove("show");
    }
});



        cartDropdown.appendChild(li);

        // Flying image animatsiyasi (optional)
        const flyingImage = productCard.querySelector("img").cloneNode(true);
        flyingImage.style.position = "fixed";
        flyingImage.style.width = productCard.querySelector("img").offsetWidth + "px";
        flyingImage.style.height = productCard.querySelector("img").offsetHeight + "px";
        flyingImage.style.left = productCard.querySelector("img").getBoundingClientRect().left + "px";
        flyingImage.style.top = productCard.querySelector("img").getBoundingClientRect().top + "px";
        flyingImage.style.transition = "all 0.8s ease-in-out";
        flyingImage.style.zIndex = 1000;
        document.body.appendChild(flyingImage);

        const cartRect = cartConta.getBoundingClientRect();
        setTimeout(() => {
            flyingImage.style.left = cartRect.left + "px";
            flyingImage.style.top = cartRect.top + "px";
            flyingImage.style.width = "0px";
            flyingImage.style.height = "0px";
            flyingImage.style.opacity = "0.5";
        }, 10);

        flyingImage.addEventListener("transitionend", () => {
            flyingImage.remove();
        });
    });
});

// Body click - dropdown yopish
// document.body.addEventListener("click", () => {
//     cartContainer.classList.remove("show");
// });

const cartBtn = document.getElementById('cartBtn');
const cartItems = document.getElementById('cartItems');
const cartList = document.getElementById('cartList');
const cartCounts = document.getElementById('cart-count');

let cart = [];

// Masalan mahsulotlar
// const products = [
//   {id:1, name:"Apple", price:"$1", img:"https://via.placeholder.com/50"},
//   {id:2, name:"Banana", price:"$2", img:"https://via.placeholder.com/50"},
//   {id:3, name:"Orange", price:"$3", img:"https://via.placeholder.com/50"}
// ];

// Mahsulotni cartga qo'shish
function addToCart(product) {
    cart.push(product);
    updateCartUI();
}

// Cartni yangilash
function updateCartUI() {
    cartList.innerHTML = "";
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="item-info">
                <span>${item.name}</span>
                <span>${item.price}</span>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">×</button>
        `;
        cartList.appendChild(li);
    });
    cartCount.textContent = cart.length;
}

// Itemni o'chirish
function removeItem(index) {
    cart.splice(index,1);
    updateCartUI();
}

cartBtn.addEventListener("click", () => {
    cartItems.classList.toggle("show");
});

const orderBtn = document.querySelector(".order-btn");

function updateCartUI() {
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="${item.img}" width="50">
            <div class="item-info">
                <span>${item.name}</span>
                <span>${item.price}</span>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">×</button>
        `;
        cartList.appendChild(li);
    });

    cartCount.textContent = cart.length;
    orderBtn.disabled = cart.length === 0;
}



