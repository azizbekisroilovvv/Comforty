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

const track = document.getElementById("track");
let cards = Array.from(document.querySelectorAll(".card"));

const cardWidth = 280; // card + gap

cards.forEach(card => {
  const clone = card.cloneNode(true);
  track.appendChild(clone);
});
cards = Array.from(document.querySelectorAll(".card"));

let index = 0;

setInterval(() => {
  index++;
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  if (index >= cards.length / 2) {
    index = 0;
    track.style.transition = "none";
    track.style.transform = `translateX(0)`;
    requestAnimationFrame(() => {
      track.style.transition = "transform 0.8s linear";
    });
  }

}, 3000);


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

function signup() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");

  if (!email && !pass) {
    msg.innerText = "Siz hech narsa kiritmadingiz";
    msg.style.color = "red";
  }
  else if (email.endsWith("@gmail.com") && pass.length >= 8) {
    msg.innerText = "✅ Siz ro‘yxatdan o‘tdingiz";
    msg.style.color = "green";
  }
  else {
    msg.innerText = "❌ Qaytadan urinib ko‘ring";
    msg.style.color = "red";
  }
}

function signup() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();
  const msg = document.getElementById("msg");
  const overlay = document.getElementById("signupOverlay");

  if (!email && !pass) {
    msg.innerText = "Siz hech narsa kiritmadingiz";
    msg.style.color = "red";
    autoClose();
    return;
  }

  if (email.endsWith("@gmail.com") && pass.length >= 8) {
    msg.innerText = "✅ Siz ro‘yxatdan o‘tdingiz";
    msg.style.color = "green";
    autoClose();
  }
  else {
    msg.innerText = "❌ Qaytadan urinib ko‘ring";
    msg.style.color = "red";
    autoClose();
  }
}

function autoClose() {
  const overlay = document.getElementById("signupOverlay");

  setTimeout(() => {
    overlay.classList.add("hide");

    setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.classList.remove("hide");
      resetForm();
    }, 300);

  }, 3000);
}

function resetForm() {
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("msg").innerText = "";
}




// const cartIcon = document.querySelector('.cart-conta .bought'); // tepada savatcha soni
// const cartDropdown = document.getElementById('cartDropdown');
// const cartItemsList = document.getElementById('cartItems');
// const emptyCartText = document.getElementById('emptyCart');

// let cartCount = 0;
// let cartProducts = [];

// const cartButtons = document.querySelectorAll('.cart-btn, .cart');

// cartButtons.forEach(btn => {
//   btn.addEventListener('click', () => {
//     cartCount++;
//     cartIcon.textContent = cartCount;

//     const productCard = btn.closest('.product-card, .cards');
//     const productName = productCard.querySelector('h4').textContent;
//     cartProducts.push(productName);

//     updateCartList();
//   });
// });

// function updateCartList() {
//   cartItemsList.innerHTML = '';
//   if (cartProducts.length === 0) {
//     emptyCartText.style.display = 'block';
//   } else {
//     emptyCartText.style.display = 'none';
//     cartProducts.forEach(product => {
//       const li = document.createElement('li');
//       li.textContent = product;
//       li.style.padding = '5px 0';
//       li.style.borderBottom = '1px solid #eee';
//       cartItemsList.appendChild(li);
//     });
//   }
// }

// document.querySelector('.cart-conta').addEventListener('click', () => {
//   cartDropdown.classList.toggle('hidden');
// });


// const cartIcon = document.querySelector(".cart-icon");
// const cartDropdown = document.querySelector(".cart-dropdown");
// const addButtons = document.querySelectorAll(".add-cart");
// const cartItemsList = document.querySelector(".cart-items");
// const cartCount = document.querySelector(".cart-count");

// let cart = [];

// cartIcon.addEventListener("click", () => {
//   cartDropdown.classList.toggle("hidden");
// });

// addButtons.forEach(button => {
//   button.addEventListener("click", () => {
//     const productCard = button.parentElement;
//     const name = productCard.querySelector("h4").textContent;
//     const price = productCard.querySelector("p").textContent;

//     cart.push({name, price});
//     updateCartUI();
//   });
// });

// function removeItem(index) {
//   cart.splice(index, 1);
//   updateCartUI();
// }

// // Update cart UI
// function updateCartUI() {
//   cartItemsList.innerHTML = "";
//   cart.forEach((item, index) => {
//     const li = document.createElement("li");
//     li.innerHTML = `${item.name} - ${item.price} <span onclick="removeItem(${index})">X</span>`;
//     cartItemsList.appendChild(li);
//   });
//   cartCount.textContent = cart.length;
// }




const cartCounter = document.querySelector(".bought");
const cartButtons = document.querySelectorAll(".cart-btn, .cart");
const cartDropdown = document.querySelector("#cartItems ul");
const cartConta = document.querySelector(".cart-conta");
const cartContainer = document.querySelector("#cartItems");

let cartCount = 0;

// Cart dropdown toggle
cartConta.addEventListener("click", (e) => {
    e.stopPropagation();
    cartContainer.classList.toggle("show");
});

// Tugma bosilganda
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
        li.querySelector(".remove-btn").addEventListener("click", () => {
            li.remove();
            cartCount--;
            cartCounter.textContent = cartCount;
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
document.body.addEventListener("click", () => {
    cartContainer.classList.remove("show");
});

const cartBtn = document.getElementById('cartBtn');
const cartItems = document.getElementById('cartItems');
const cartList = document.getElementById('cartList');
const cartCounts = document.getElementById('cart-count');

let cart = [];

// Masalan mahsulotlar
const products = [
  {id:1, name:"Apple", price:"$1", img:"https://via.placeholder.com/50"},
  {id:2, name:"Banana", price:"$2", img:"https://via.placeholder.com/50"},
  {id:3, name:"Orange", price:"$3", img:"https://via.placeholder.com/50"}
];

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




