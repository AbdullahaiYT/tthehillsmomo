const categories = [
  { id: 'All', name: 'All', emoji: '🍽️' },
  { id: 'Momos', name: 'Momos', emoji: '🥟' },
  { id: 'Pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'Noodles', name: 'Noodles', emoji: '🍜' },
  { id: 'Pasta', name: 'Pasta', emoji: '🍝' },
  { id: 'Fries', name: 'Fries', emoji: '🍟' },
  { id: 'Shakes', name: 'Shakes', emoji: '🥤' },
  { id: 'Chicken', name: 'Chicken', emoji: '🍗' },
  { id: 'Burgers', name: 'Burgers', emoji: '🍔' },
  { id: 'Add-Ons', name: 'Add-Ons', emoji: '➕' }
];

const imgs = {
  Momos: 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=80',
  Pizza: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
  Noodles: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80',
  Pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
  Fries: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80',
  Shakes: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80',
  Chicken: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80',
  Burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  'Add-Ons': 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&q=80'
};

const itemImgs = {
  'Veg Steam Momo': 'https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=80',
  'Veg Kurkure Momo': 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80',
  'Chicken Steam Momo': 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80',
  'Chicken Kurkure Momo': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80',
  'Veg Noodles': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80',
  'Hakka Noodles': 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80',
  'Chicken Hakka Noodles': 'https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&q=80',
  'Red Sauce Pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
  'White Sauce Pasta': 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80',
  'Chicken Red Sauce Pasta': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80',
  'Chicken White Sauce Pasta': 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=400&q=80',
  'Margherita Pizza': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
  'Veg Pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  'Corn Pizza': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
  'Onion Pizza': 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&q=80',
  'Capsicum Pizza': 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80',
  'Double Cheese Pizza': 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80',
  'Paneer Pizza': 'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=400&q=80',
  'Chicken Pizza': 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80',
  'Classic Fries': 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80',
  'Peri-Peri Fries': 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&q=80',
  'Cheesy Fries': 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=400&q=80',
  'Cold Drink': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80',
  'Hot Coffee': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
  'Cold Coffee': 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&q=80',
  'Vanilla Shake': 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80',
  'Strawberry Shake': 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&q=80',
  'Chocolate Shake': 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400&q=80',
  'Butterscotch Shake': 'https://images.unsplash.com/photo-1553787499-6f9133860278?w=400&q=80',
  'Chicken Popcorn': 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80',
  'Chicken Masala Popcorn': 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80',
  'Chicken Cheese Popcorn': 'https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&q=80',
  'Chicken Strip': 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&q=80',
  'Chicken Masala Strip': 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80',
  'Chicken Cheese Strip': 'https://images.unsplash.com/photo-1614398751058-eb2e0bf63e53?w=400&q=80',
  'Veg Burger': 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80',
  'Veg Cheese Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
  'Chicken Burger': 'https://images.unsplash.com/photo-1615297928064-24977384d0da?w=400&q=80',
  'Chicken Cheese Burger': 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&q=80',
  'Chutney Dip': 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400&q=80',
  'Mayonnaise Dip': 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&q=80',
  'Extra Cheese': 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80',
  'Leftover Packing': 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80'
};

const menu = [
  { name: 'Veg Steam Momo', cat: 'Momos', half: 50, full: 100 },
  { name: 'Veg Kurkure Momo', cat: 'Momos', half: 70, full: 140 },
  { name: 'Chicken Steam Momo', cat: 'Momos', half: 70, full: 140 },
  { name: 'Chicken Kurkure Momo', cat: 'Momos', half: 90, full: 180 },
  { name: 'Veg Noodles', cat: 'Noodles', price: 80 },
  { name: 'Hakka Noodles', cat: 'Noodles', price: 100 },
  { name: 'Chicken Hakka Noodles', cat: 'Noodles', price: 120 },
  { name: 'Red Sauce Pasta', cat: 'Pasta', price: 120 },
  { name: 'White Sauce Pasta', cat: 'Pasta', price: 130 },
  { name: 'Chicken Red Sauce Pasta', cat: 'Pasta', price: 140 },
  { name: 'Chicken White Sauce Pasta', cat: 'Pasta', price: 150 },
  { name: 'Margherita Pizza', cat: 'Pizza', price: 130 },
  { name: 'Veg Pizza', cat: 'Pizza', price: 140 },
  { name: 'Corn Pizza', cat: 'Pizza', price: 140 },
  { name: 'Onion Pizza', cat: 'Pizza', price: 140 },
  { name: 'Capsicum Pizza', cat: 'Pizza', price: 140 },
  { name: 'Double Cheese Pizza', cat: 'Pizza', price: 160 },
  { name: 'Paneer Pizza', cat: 'Pizza', price: 160 },
  { name: 'Chicken Pizza', cat: 'Pizza', price: 170 },
  { name: 'Classic Fries', cat: 'Fries', price: 60 },
  { name: 'Peri-Peri Fries', cat: 'Fries', price: 70 },
  { name: 'Cheesy Fries', cat: 'Fries', price: 90 },
  { name: 'Cold Drink', cat: 'Shakes', price: 25 },
  { name: 'Hot Coffee', cat: 'Shakes', price: 30 },
  { name: 'Cold Coffee', cat: 'Shakes', price: 80 },
  { name: 'Vanilla Shake', cat: 'Shakes', price: 80 },
  { name: 'Strawberry Shake', cat: 'Shakes', price: 80 },
  { name: 'Chocolate Shake', cat: 'Shakes', price: 80 },
  { name: 'Butterscotch Shake', cat: 'Shakes', price: 80 },
  { name: 'Chicken Popcorn', cat: 'Chicken', note: '9 to 10 Pcs', price: 140 },
  { name: 'Chicken Masala Popcorn', cat: 'Chicken', note: '9 to 10 Pcs', price: 140 },
  { name: 'Chicken Cheese Popcorn', cat: 'Chicken', note: '9 to 10 Pcs', price: 160 },
  { name: 'Chicken Strip', cat: 'Chicken', note: '3 Pcs', price: 140 },
  { name: 'Chicken Masala Strip', cat: 'Chicken', note: '3 Pcs', price: 140 },
  { name: 'Chicken Cheese Strip', cat: 'Chicken', note: '3 Pcs', price: 160 },
  { name: 'Veg Burger', cat: 'Burgers', price: 50 },
  { name: 'Veg Cheese Burger', cat: 'Burgers', price: 70 },
  { name: 'Chicken Burger', cat: 'Burgers', price: 90 },
  { name: 'Chicken Cheese Burger', cat: 'Burgers', price: 110 },
  { name: 'Chutney Dip', cat: 'Add-Ons', price: 5 },
  { name: 'Mayonnaise Dip', cat: 'Add-Ons', price: 5 },
  { name: 'Extra Cheese', cat: 'Add-Ons', price: 10 },
  { name: 'Leftover Packing', cat: 'Add-Ons', price: 10 }
];

let activeCat = 'All';
let currentMode = 'Dine In';
let cart = [];
let toastTimer;

function showToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function getUniqueImg(item) {
  return itemImgs[item.name] || imgs[item.cat];
}

function renderCategories() {
  document.getElementById('categoryBar').innerHTML = categories.map(c => `
    <div class="cat-item ${activeCat === c.id ? 'active' : ''}" onclick="filterCat('${c.id}')">
      <div class="emoji">${c.emoji}</div>
      <span>${c.name}</span>
    </div>
  `).join('');
}

function renderMenu() {
  const list = activeCat === 'All' ? menu : menu.filter(i => i.cat === activeCat);
  document.getElementById('menuGrid').innerHTML = list.map((item, idx) => {
    const isHalfFull = item.half !== undefined;
    const defaultPrice = isHalfFull ? item.half : item.price;
    const imgUrl = item.img || getUniqueImg(item);
    const fallbackImg = imgs[item.cat];
    return `
      <div class="food-card" id="card-${idx}">
        <div class="img-box">
          <img src="${imgUrl}" onerror="this.onerror=null;this.src='${fallbackImg}';" alt="${item.name}" loading="lazy">
          <button class="fav-btn" onclick="toggleFav(this)"><i class="fa-regular fa-heart"></i></button>
        </div>
        <div class="food-title">${item.name}</div>
        ${item.note ? `<div class="sub-note">${item.note}</div>` : ''}
        ${isHalfFull ? `
          <div class="size-switch">
            <button class="size-btn active" onclick="setSize(${idx}, 'Half', ${item.half}, this)">Half ₹${item.half}</button>
            <button class="size-btn" onclick="setSize(${idx}, 'Full', ${item.full}, this)">Full ₹${item.full}</button>
          </div>
        ` : ''}
        <div class="card-bottom">
          <div class="price" id="price-${idx}">₹${defaultPrice}</div>
          <button class="add-btn" id="btn-${idx}" onclick="addToCart('${item.name}', ${defaultPrice}, '${isHalfFull ? 'Half' : ''}')">Add +</button>
        </div>
      </div>
    `;
  }).join('');
}

function filterCat(cat) {
  activeCat = cat;
  renderCategories();
  renderMenu();
}

function setSize(idx, size, price, btn) {
  btn.parentElement.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(`price-${idx}`).innerText = '₹' + price;
  const name = document.querySelector(`#card-${idx} .food-title`).innerText;
  document.getElementById(`btn-${idx}`).setAttribute('onclick', `addToCart('${name}', ${price}, '${size}')`);
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

function updateCartUI() {
  const total = getCartTotal();
  document.getElementById('cartCount').innerText = cart.length;
  document.getElementById('fcItems').innerText = cart.length;
  document.getElementById('fcTotal').innerText = total;
  document.getElementById('cartTotal').innerText = total;

  const fc = document.getElementById('floatingCart');
  if (cart.length > 0) fc.classList.add('show');
  else fc.classList.remove('show');

  let html = cart.length
    ? cart.map((item, idx) => `
        <div class="cart-row">
          <span>${idx + 1}. ${item.name}</span>
          <div>
            <b>₹${item.price}</b>
            <button class="cancel-btn" onclick="removeItem(${idx})">Cancel</button>
          </div>
        </div>
      `).join('')
    : '<p style="text-align:center;color:#555;padding:15px;">Cart khali hai</p>';

  const lastOrder = JSON.parse(localStorage.getItem('lastPlacedOrder'));
  if (lastOrder) {
    html += `
      <div class="placed-order-box">
        <b>Last Placed Order (${lastOrder.id})</b><br>
        <span>${lastOrder.name} | Total: ₹${lastOrder.total}</span>
        <button class="cancel-order-btn" onclick="cancelPlacedOrder()">
          <i class="fa-solid fa-ban"></i> Cancel Placed Order on WhatsApp
        </button>
      </div>
    `;
  }

  document.getElementById('cartItems').innerHTML = html;
}

function addToCart(name, price, size) {
  const fullName = size ? `${name} (${size})` : name;
  cart.push({ name: fullName, price });
  updateCartUI();
  showToast(`${fullName} added!`);
}

function removeItem(idx) {
  cart.splice(idx, 1);
  updateCartUI();
  if (cart.length === 0) closeModal('cartModal');
}

function openCartModal() {
  updateCartUI();
  document.getElementById('cartModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function openCheckout() {
  if (cart.length === 0) return showToast('Pehle kuch item add karein!');
  const total = getCartTotal();

  if (currentMode === 'Home Delivery' && total < 250) {
    return showToast(`Home Delivery ke liye ₹250+ ka order karein (Abhi ₹${total} hai)`);
  }

  closeModal('cartModal');
  document.getElementById('modeTag').innerText = `Order Mode: ${currentMode}`;

  let fieldsHTML = `
    <div class="input-group">
      <label>Your Name</label>
      <input type="text" id="custName" placeholder="Apna naam likhein">
    </div>
  `;

  if (currentMode === 'Dine In') {
    fieldsHTML += `
      <div class="input-group">
        <label>Table No.</label>
        <input type="text" id="custExtra" placeholder="e.g. Table 4">
      </div>
    `;
  } else if (currentMode === 'Takeaway') {
    fieldsHTML += `
      <div class="input-group">
        <label>Mobile Number</label>
        <input type="tel" id="custExtra" placeholder="10 digit mobile number">
      </div>
    `;
  } else {
    fieldsHTML += `
      <div class="input-group">
        <label>Mobile Number</label>
        <input type="tel" id="custExtra" placeholder="10 digit mobile number">
      </div>
      <div class="input-group">
        <label>Delivery Address</label>
        <input type="text" id="custAddress" placeholder="Poora address likhein">
      </div>
    `;
  }

  document.getElementById('checkoutFields').innerHTML = fieldsHTML;
  document.getElementById('checkoutModal').classList.add('open');
}

function sendWhatsAppOrder() {
  const name = document.getElementById('custName').value.trim();
  const extra = document.getElementById('custExtra').value.trim();
  const addrEl = document.getElementById('custAddress');
  const address = addrEl ? addrEl.value.trim() : '';

  const fakeNames = ['xyz', 'abc', 'abcd', 'test', 'demo', 'asdf', 'qwer', 'none', 'null', 'name'];
  const nameRegex = /^[a-zA-Z\s]{3,30}$/;
  const repeatedChars = /(.)\1{2,}/i;

  if (!nameRegex.test(name) || fakeNames.includes(name.toLowerCase()) || repeatedChars.test(name)) {
    return showToast('Kripya apna asli naam likhein (XYZ/ABCD valid nahi hai)');
  }

  if (currentMode === 'Dine In') {
    const tableRegex = /^(table\s*)?[1-9][0-9]?$/i;
    if (!tableRegex.test(extra)) {
      return showToast('Sahi Table Number likhein (jaise: 1, 2, 4)');
    }
  } else {
    const phoneRegex = /^[6-9]\d{9}$/;
    const fakePhones = ['9876543210', '6789012345', '9999999999', '8888888888', '7777777777', '6666666666'];
    const allSameDigits = /^(\d)\1{9}$/;

    if (!phoneRegex.test(extra) || fakePhones.includes(extra) || allSameDigits.test(extra)) {
      return showToast('Kripya sahi 10-digit Mobile Number likhein!');
    }
  }

  if (currentMode === 'Home Delivery' && address.length < 10) {
    return showToast('Kripya poora Delivery Address likhein (kam se kam 10 akshar)');
  }

  const orderId = 'HM' + Math.floor(1000 + Math.random() * 9000);
  const total = getCartTotal();
  const itemsList = cart.map((item, i) => `${i + 1}. ${item.name} - ₹${item.price}`).join('\n');

  let msg = `*New Order (${orderId}) - The Hills Momo*\n`;
  msg += `Mode: *${currentMode}*\n`;
  msg += `Name: ${name}\n`;
  if (currentMode === 'Dine In') msg += `Table No: ${extra}\n`;
  else msg += `Mobile: ${extra}\n`;
  if (currentMode === 'Home Delivery') msg += `Address: ${address}\n`;
  msg += `\n*Order Items:*\n${itemsList}\n\n*Total Bill: ₹${total}*`;

  localStorage.setItem('lastPlacedOrder', JSON.stringify({
    id: orderId,
    name: name,
    mode: currentMode,
    extra: extra,
    total: total,
    items: itemsList
  }));

  cart = [];
  updateCartUI();
  closeModal('checkoutModal');
  window.open(`https://wa.me/919690443134?text=${encodeURIComponent(msg)}`, '_blank');
}

function cancelPlacedOrder() {
  const lastOrder = JSON.parse(localStorage.getItem('lastPlacedOrder'));
  if (!lastOrder) return;

  let msg = `❌ *ORDER CANCELLED (${lastOrder.id})*\n`;
  msg += `Name: ${lastOrder.name}\n`;
  msg += `Mode: ${lastOrder.mode} (${lastOrder.extra})\n`;
  msg += `Total: ₹${lastOrder.total}\n\n`;
  msg += `Please cancel my order.`;

  localStorage.removeItem('lastPlacedOrder');
  updateCartUI();
  closeModal('cartModal');
  window.open(`https://wa.me/919690443134?text=${encodeURIComponent(msg)}`, '_blank');
}

function toggleFav(btn) {
  btn.classList.toggle('liked');
  const icon = btn.querySelector('i');
  icon.classList.toggle('fa-regular');
  icon.classList.toggle('fa-solid');
}

function selectTab(el, mode) {
  currentMode = mode;
  document.querySelectorAll('.service-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

function selectNav(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
}

renderCategories();
renderMenu();