// ດຶງຮູບອາຫານຕົວຈິງຕາມຊື່ເມນູຈາກ Wikimedia Commons (Wikipedia)
function photo(filename) {
  return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(filename) + '?width=600';
}

const PRODUCTS_KEY = 'rainfood_products';
const ORDERS_KEY = 'rainfood_orders';
const CART_KEY = 'rainfood_cart';

const defaultProducts = [
  // ================= ອາຫານລາວ (8 ເມນູ) =================
  { name: 'ຕຳໝາກຫຸ່ງລາວ (ອາຫານລາວ)', type: 'lao', price: 35000, img: photo('Som tam thai.JPG') },
  { name: 'ລາບໝູ / ລາບງົວ (ອາຫານລາວ)', type: 'lao', price: 55000, img: photo('Larb Thai food .JPG') },
  { name: 'ປີ້ງໄກ່ບ້ານ + ແຈ່ວ (ອາຫານລາວ)', type: 'lao', price: 65000, img: photo('Kai yang and nam chim.jpg') },
  { name: 'ຊຸດຕຳໝາກຫຸ່ງ + ປີ້ງໄກ່ + ເຂົ້າໜຽວ (ອາຫານລາວ)', type: 'lao', price: 95000, img: photo('Som tam khao niao kai yang.jpg') },
  { name: 'ເຂົ້າຊອຍຫຼວງພະບາງ (ອາຫານລາວ)', type: 'lao', price: 35000, img: photo('Lao-style khao soi.jpg') },
  { name: 'ເຂົ້າປຸ້ນນ້ຳກະທິ (ອາຫານລາວ)', type: 'lao', price: 35000, img: photo('Khao poon.jpg') },
  { name: 'ໄສ້ອົ່ວສະໝຸນໄພ (ອາຫານລາວ)', type: 'lao', price: 50000, img: photo('Sai ua CR.jpg') },
  { name: 'ເຂົ້າໜຽວຮ້ອນໆ ໃສ່ຕິບ (ອາຫານລາວ)', type: 'lao', price: 15000, img: photo('Sticky rice at Kualao Restaurant.jpg') },

  // ================= ອາຫານໄທ (8 ເມນູ) =================
  { name: 'ຜັດກະເພົາໝູກອບໄຂ່ດາວ (ອາຫານໄທ)', type: 'thai', price: 45000, img: photo('2017 0426 Mu krop phat kaphrao khai dao rat khao in Ayutthaya.jpg') },
  { name: 'ຕົ້ມຍຳກຸ້ງນ້ຳຂຸ້ນ (ອາຫານໄທ)', type: 'thai', price: 75000, img: photo('Tom yum.jpg') },
  { name: 'ຜັດໄທ (ອາຫານໄທ)', type: 'thai', price: 45000, img: photo('Pad Thai with Pork - Unithai.jpg') },
  { name: 'ແກງຂຽວຫວານ + ເຂົ້າສວຍ (ອາຫານໄທ)', type: 'thai', price: 55000, img: photo('Thai Green Curry with Rice.jpg') },
  { name: 'ຕົ້ມຂ່າໄກ່ (ອາຫານໄທ)', type: 'thai', price: 60000, img: photo('Tom Kha Kai in Phra Nakhon District, Bangkok, Thailand.jpg') },
  { name: 'ຜັດຊີອິ๊ວ (ອາຫານໄທ)', type: 'thai', price: 40000, img: photo('Pad see ew.jpg') },
  { name: 'ເຂົ້າຜັດໄກ່ / ທະເລ (ອາຫານໄທ)', type: 'thai', price: 40000, img: photo('Thai Fried Rice with Chicken - Kao Gang (2440905796).jpg') },
  { name: 'ເຂົ້າໜຽວໝາກມ່ວງ (ອາຫານໄທ)', type: 'thai', price: 35000, img: photo('Mango sticky rice.jpg') },

  // ================= ອາຫານຈີນ (8 ເມນູ) =================
  { name: 'ສ່ຽວຫຼົງເປົາ (ອາຫານຈີນ)', type: 'chinese', price: 45000, img: photo('Xiaolongbao in Shanghai, China by avlxyz.jpg') },
  { name: 'ເປັດປັກກິ່ງ (ອາຫານຈີນ)', type: 'chinese', price: 150000, img: photo('Peking Duck, in a restaurant in Peking.jpg') },
  { name: 'ໄກ່ຜັດເມັດມະມ່ວງ Kung Pao Chicken (ອາຫານຈີນ)', type: 'chinese', price: 60000, img: photo('Kung Pao chicken (western version) -1.jpg') },
  { name: 'ໝູຜັດປ້ຽວຫວານ (ອາຫານຈີນ)', type: 'chinese', price: 55000, img: photo('Sweet-and-sour pork.jpg') },
  { name: 'ເຕົ້າຫູ້ຊົງເຄື່ອງ Mapo Tofu (ອາຫານຈີນ)', type: 'chinese', price: 50000, img: photo('Mapo tofu (vegetarian version).png') },
  { name: 'ໝູແດງຮົງກົງ Char Siu (ອາຫານຈີນ)', type: 'chinese', price: 65000, img: photo('Char Siew with Pak Choy.jpg') },
  { name: 'ກ້ຽວນ້ຳຊົງເຄື່ອງ Wonton Soup (ອາຫານຈີນ)', type: 'chinese', price: 40000, img: photo('FOOD Wonton Soup.jpg') },
  { name: 'ໝີ່ຜັດຈີນ Chow Mein (ອາຫານຈີນ)', type: 'chinese', price: 45000, img: photo('Chow mein 1 by yuen.jpg') },

  // ================= ນ້ຳຕ່າງໆ (8 ເມນູ) =================
  { name: 'ຊາໄທໄຂ່ມຸກ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 22000, img: photo('Thai Iced Bubble Tea - Sonoma Pho - Stierch - 2019.jpg') },
  { name: 'ຊານົມໄຂ່ມຸກບຣາວຊູກ້າ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 25000, img: photo('Bubble tea six languages.jpg') },
  { name: 'ກາເຟເຢັນ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 22000, img: photo('Iced coffee, Chiang Rai.jpg') },
  { name: 'ຊາຂຽວມັດຊະລາເຕ້ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 25000, img: photo('Matcha latte.jpg') },
  { name: 'ນ້ຳໝາກໂມປັ່ນ / ຄັ້ນສົດ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 20000, img: photo('Watermelon juice in a glass.jpg') },
  { name: 'ນ້ຳໝາກມ່ວງປັ່ນ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 22000, img: photo('Fresh-mango-smoothie 02.jpg') },
  { name: 'ນ້ຳໝາກກ້ຽງຄັ້ນສົດ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 20000, img: photo('Orange juice 1.jpg') },
  { name: 'ນ້ຳໝາກພ້າວອ່ອນປັ່ນ (ນ້ຳຕ່າງໆ)', type: 'drink', price: 22000, img: photo('Coconut Drink (Unsplash).jpg') }
];

// ໂຫຼດເມນູຈາກ localStorage (ຖ້າ Admin ແກ້ໄຂ ຫຼື ເພີ່ມເມນູ ຈະອັບເດດທັນທີ)
function loadProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
  } catch (e) {}
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
  return defaultProducts.slice();
}

let products = loadProducts();
let currentType = 'all';

let slider = document.getElementById('slider');
let cartNum = document.getElementById('cart-num');

// ເກັບກະຕ່າໄວ້ໃນ localStorage ເພື່ອບໍ່ໃຫ້ຫາຍຕອນ refresh
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

function showProducts(type) {
  currentType = type;
  slider.innerHTML = '';

  for (let i = 0; i < products.length; i++) {
    let p = products[i];
    if (type !== 'all' && p.type !== type) continue;

    slider.innerHTML += `
      <div class="card">
        <div class="pic">
          <img src="${p.img}" alt="${p.name}" onclick="viewImg(${i})" title="ກົດເພື່ອເບິ່ງຮູບໃຫຍ່">
        </div>
        <div class="info">
          <h3>${p.name}</h3>
          <p class="price">${Number(p.price).toLocaleString()} ກີບ</p>
          <button type="button" onclick="addCart(${i})">ເພີ່ມໃສ່ກະຕ່າ</button>
        </div>
      </div>
    `;
  }
  slider.scrollLeft = 0;
}

function addCart(i) {
  let found = cart.find(item => item.id == i);
  if (found) {
    found.qty++;
  } else {
    cart.push({ id: i, qty: 1 });
  }
  updateCart();
}

function changeQty(i, n) {
  let item = cart.find(item => item.id == i);
  if (!item) return;
  item.qty += n;
  if (item.qty <= 0) {
    removeItem(i);
    return;
  }
  updateCart();
}

function removeItem(i) {
  cart = cart.filter(item => item.id != i);
  updateCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    let p = products[item.id];
    return p ? sum + Number(p.price) * item.qty : sum;
  }, 0);
}

function updateCart() {
  cart = cart.filter(item => !!products[item.id]);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  let box = document.getElementById('cart-items');
  let count = 0;
  let total = 0;
  box.innerHTML = '';

  if (cart.length === 0) {
    box.innerHTML = '<p class="empty">ຍັງບໍ່ມີເມນູໃນກະຕ່າ</p>';
  }

  cart.forEach(function (item) {
    let p = products[item.id];
    if (!p) return;
    count += item.qty;
    total += Number(p.price) * item.qty;

    box.innerHTML += `
      <div class="item">
        <img src="${p.img}" alt="${p.name}">
        <div class="detail">
          <h4>${p.name}</h4>
          <p>${Number(p.price).toLocaleString()} ກີບ</p>
        </div>
        <div class="qty">
          <button type="button" onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button type="button" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button type="button" class="remove" onclick="removeItem(${item.id})">✕</button>
      </div>
    `;
  });

  cartNum.innerText = count;
  document.getElementById('total').innerText = total.toLocaleString() + ' ກີບ';
}

showProducts('all');
updateCart();

// ອັບເດດອັດຕະໂນມັດເມື່ອ Admin ແກ້ໄຂເມນູໃນອີກ tab ໜຶ່ງ
window.addEventListener('storage', function (e) {
  if (e.key === PRODUCTS_KEY) {
    products = loadProducts();
    showProducts(currentType);
    updateCart();
  }
});

// ປຸ່ມເລື່ອນຊ້າຍ-ຂວາ
document.getElementById('next').onclick = function () {
  slider.scrollLeft += 270;
};
document.getElementById('prev').onclick = function () {
  slider.scrollLeft -= 270;
};

// ເລື່ອນເອງທຸກ 3 ວິ, ຮອດທ້າຍແລ້ວກັບໄປເລີ່ມໃໝ່
setInterval(function () {
  if (slider.matches(':hover')) return;

  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 10) {
    slider.scrollLeft = 0;
  } else {
    slider.scrollLeft += 270;
  }
}, 3000);

// ກອງປະເພດອາຫານ
let tabs = document.querySelectorAll('.tabs button');
tabs.forEach(function (tab) {
  tab.onclick = function () {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    showProducts(tab.dataset.type);
  };
});

// ເມນູມືຖື
let menu = document.querySelector('.menu');
document.querySelector('.burger').onclick = function () {
  menu.classList.toggle('show');
};
document.querySelectorAll('.menu a').forEach(function (a) {
  a.onclick = () => menu.classList.remove('show');
});

// ເປີດ-ປິດ ກະຕ່າ
let cartBox = document.getElementById('cart-box');
let overlay = document.getElementById('overlay');

function openCart() {
  cartBox.classList.add('show');
  overlay.classList.add('show');
}
function closeCart() {
  cartBox.classList.remove('show');
  overlay.classList.remove('show');
}

document.querySelector('.cart').onclick = openCart;
document.getElementById('close-cart').onclick = closeCart;
overlay.onclick = closeCart;

// ============ ແນບສະລິບ & ສົ່ງອໍເດີ້ເຂົ້າ admin.html ============
const checkoutModal = document.getElementById('checkout-modal');
const slipInput = document.getElementById('cust-slip');
const slipPreview = document.getElementById('slip-preview');
let slipDataUrl = '';

document.getElementById('open-checkout').onclick = function () {
  if (cart.length === 0) {
    alert('ກະລຸນາເລືອກເມນູອາຫານກ່ອນ');
    return;
  }
  document.getElementById('checkout-total').innerText = getCartTotal().toLocaleString() + ' ກີບ';
  checkoutModal.classList.add('show');
  closeCart();
};

document.getElementById('close-checkout').onclick = function () {
  checkoutModal.classList.remove('show');
};

slipInput.addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (!file) {
    slipDataUrl = '';
    slipPreview.classList.remove('show');
    return;
  }
  const reader = new FileReader();
  reader.onload = function (ev) {
    slipDataUrl = ev.target.result;
    slipPreview.src = slipDataUrl;
    slipPreview.classList.add('show');
  };
  reader.readAsDataURL(file);
});

document.getElementById('checkout-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const customer = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  if (!customer || !phone || cart.length === 0) return;

  const itemsText = cart.map(item => {
    const p = products[item.id];
    return p.name + ' x' + item.qty;
  }).join(', ');

  const total = getCartTotal();
  const orderId = String(Math.floor(100000 + Math.random() * 900000));
  const now = new Date();
  const createdAt = now.toLocaleDateString('en-GB') + ' ' + now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch (err) {
    orders = [];
  }

  orders.unshift({
    id: orderId,
    customer: customer,
    phone: phone,
    items: itemsText,
    total: total,
    status: 'pending',
    createdAt: createdAt,
    slipImage: slipDataUrl || ''
  });

  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));

  cart = [];
  updateCart();
  e.target.reset();
  slipDataUrl = '';
  slipPreview.classList.remove('show');
  checkoutModal.classList.remove('show');

  alert('ສົ່ງອໍເດີ້ #' + orderId + ' ສຳເລັດແລ້ວ! ກະລຸນາລໍຖ້າ Admin ກວດສອບສະລິບ.');
});

// ສົ່ງລາຍການໄປ WhatsApp (ປ່ຽນເບີເປັນຂອງຮ້ານ)
document.getElementById('order').onclick = function () {
  if (cart.length === 0) {
    alert('ກະລຸນາເລືອກເມນູອາຫານກ່ອນ');
    return;
  }

  let text = 'ສະບາຍດີ, ຢາກສັ່ງອາຫານ:\n';
  let total = 0;
  cart.forEach(function (item) {
    let p = products[item.id];
    text += '- ' + p.name + ' x' + item.qty + '\n';
    total += Number(p.price) * item.qty;
  });
  text += 'ລວມ ' + total.toLocaleString() + ' ກີບ';

  window.open('https://wa.me/8562000000000?text=' + encodeURIComponent(text));
};

// ເປີດ-ປິດ ຮູບອາຫານຂະໜາດໃຫຍ່
function viewImg(i) {
  let p = products[i];
  document.getElementById('modal-pic').src = p.img;
  document.getElementById('modal-title').innerText = p.name + ' - ' + Number(p.price).toLocaleString() + ' ກີບ';
  document.getElementById('img-modal').classList.add('show');
}

function closeImg() {
  document.getElementById('img-modal').classList.remove('show');
}
