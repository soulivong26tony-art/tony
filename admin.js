const PRODUCTS_KEY = 'rainfood_products';
const ORDERS_KEY = 'rainfood_orders';

const TYPE_LABELS = {
  lao: 'ອາຫານລາວ',
  thai: 'ອາຫານໄທ',
  chinese: 'ອາຫານຈີນ',
  drink: 'ນ້ຳຕ່າງໆ'
};

let currentFilter = 'all';
let currentSearch = '';
let activeSlipId = null;

function formatKip(num) {
  return Number(num || 0).toLocaleString('en-US') + ' ກີບ';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(PRODUCTS_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) {}
  return [];
}

function saveProducts(list) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
}

function loadOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDERS_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) {}
  return [];
}

function saveOrders(list) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}

let products = loadProducts();
let orders = loadOrders();

// ຖ້າຍັງບໍ່ມີອໍເດີ້ຕົວຢ່າງ ໃຫ້ໃສ່ຕົວຢ່າງ 1 ລາຍການຕາມຮູບຕົ້ນແບບ
if (orders.length === 0) {
  orders = [
    {
      id: '768127',
      customer: 'Lotack',
      phone: '020 99948885',
      items: 'ຊຸດຕຳໝາກຫຸ່ງ + ປີ້ງໄກ່ + ເຂົ້າໜຽວ x1',
      total: 95000,
      status: 'pending',
      createdAt: '25/12/2026 11:00',
      slipImage: ''
    }
  ];
  saveOrders(orders);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

function statusBadge(status) {
  if (status === 'confirmed') return '<span class="badge badge-confirmed">ຢືນຢັນແລ້ວ</span>';
  if (status === 'rejected') return '<span class="badge badge-rejected">ປະຕິເສດແລ້ວ</span>';
  return '<span class="badge badge-pending">ລໍຖ້າກວດສອບ</span>';
}

function renderKPIs() {
  const totalOrders = orders.length;
  const pendingCount = orders.filter(o => o.status === 'pending').length;
  const confirmedSales = orders
    .filter(o => o.status === 'confirmed')
    .reduce((sum, o) => sum + Number(o.total || 0), 0);

  document.getElementById('kpiTotalOrders').textContent = totalOrders;
  document.getElementById('kpiPendingSlips').textContent = pendingCount;
  document.getElementById('kpiConfirmedSales').textContent = formatKip(confirmedSales);
  document.getElementById('kpiStoreProducts').textContent = products.length;
}

function renderOrders() {
  const tbody = document.getElementById('ordersTableBody');
  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-row">ຍັງບໍ່ມີອໍເດີ້</td></tr>';
    return;
  }

  tbody.innerHTML = orders.map(o => {
    const actions = o.status === 'pending'
      ? `<div class="actions-group">
           <button type="button" class="btn-confirm" onclick="setOrderStatus('${escapeHtml(o.id)}', 'confirmed')">ຢືນຢັນ</button>
           <button type="button" class="btn-reject" onclick="setOrderStatus('${escapeHtml(o.id)}', 'rejected')">ປະຕິເສດ</button>
         </div>`
      : `<button type="button" class="btn-soft" onclick="setOrderStatus('${escapeHtml(o.id)}', 'pending')">ປັບຄືນລໍຖ້າກວດ</button>`;

    return `
      <tr>
        <td class="order-id">#${escapeHtml(o.id)}</td>
        <td>
          <div>${escapeHtml(o.customer)}</div>
          <div class="cust-phone">${escapeHtml(o.phone)}</div>
        </td>
        <td>${escapeHtml(o.items)}</td>
        <td class="order-total">${formatKip(o.total)}</td>
        <td><button type="button" class="btn-slip" onclick="openSlip('${escapeHtml(o.id)}')">ເບິ່ງສະລິບ</button></td>
        <td>${statusBadge(o.status)}</td>
        <td>${actions}</td>
      </tr>
    `;
  }).join('');
}

function renderProducts() {
  const tbody = document.getElementById('productsTableBody');
  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" class="empty-row">ຍັງບໍ່ມີເມນູ — ເປີດ index.html ໜຶ່ງຄັ້ງເພື່ອໂຫຼດເມນູ 32 ລາຍການ ຫຼື ກົດເພີ່ມເມນູໃໝ່</td></tr>';
    return;
  }

  tbody.innerHTML = products.map((p, i) => `
    <tr>
      <td>
        <img src="${escapeHtml(p.img)}" alt="" class="prod-thumb">
        <b>${escapeHtml(p.name)}</b>
      </td>
      <td>${escapeHtml(TYPE_LABELS[p.type] || p.type)}</td>
      <td class="order-total">${formatKip(p.price)}</td>
      <td>
        <button type="button" class="btn-edit" onclick="editProduct(${i})">ແກ້ໄຂ</button>
        <button type="button" class="btn-delete" onclick="deleteProduct(${i})">ລຶບ</button>
      </td>
    </tr>
  `).join('');
}

function renderHistory() {
  const tbody = document.getElementById('historyTableBody');
  const q = currentSearch.trim().toLowerCase();
  const filtered = orders.filter(o => {
    if (currentFilter !== 'all' && o.status !== currentFilter) return false;
    if (!q) return true;
    return (
      String(o.id).toLowerCase().includes(q) ||
      String(o.customer).toLowerCase().includes(q) ||
      String(o.phone).toLowerCase().includes(q) ||
      String(o.items).toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty-row">ບໍ່ພົບລາຍການ</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(o => `
    <tr>
      <td class="order-id">#${escapeHtml(o.id)}</td>
      <td>
        <div>${escapeHtml(o.customer)}</div>
        <div class="cust-phone">${escapeHtml(o.phone)}</div>
      </td>
      <td>${escapeHtml(o.items)}</td>
      <td>${escapeHtml(o.createdAt)}</td>
      <td class="order-total">${formatKip(o.total)}</td>
      <td>${statusBadge(o.status)}</td>
    </tr>
  `).join('');
}

function renderAll() {
  renderKPIs();
  renderOrders();
  renderProducts();
  renderHistory();
}

function setOrderStatus(id, status) {
  const order = orders.find(o => String(o.id) === String(id));
  if (!order) return;
  order.status = status;
  saveOrders(orders);
  renderAll();
  showToast(status === 'confirmed' ? `ຢືນຢັນ #${id} ສຳເລັດແລ້ວ` : status === 'rejected' ? `ປະຕິເສດ #${id} ແລ້ວ` : `ປັບຄືນສະຖານະ #${id}`);
}

function openSlip(id) {
  const order = orders.find(o => String(o.id) === String(id));
  if (!order) return;
  activeSlipId = id;
  document.getElementById('slipModalTitle').textContent = 'ສະລິບໂອນເງິນ #' + order.id;

  const body = document.getElementById('slipModalBody');
  if (order.slipImage) {
    body.innerHTML = `
      <img src="${order.slipImage}" class="slip-img-view" alt="ສະລິບ">
      <div style="font-size:13px;color:#334155;">
        <b>ຜູ້ໂອນ:</b> ${escapeHtml(order.customer)} (${escapeHtml(order.phone)})<br>
        <b>ຍອດໂອນ:</b> ${formatKip(order.total)}
      </div>
    `;
  } else {
    body.innerHTML = `
      <div class="slip-placeholder">
        <b>ຍັງບໍ່ມີຮູບສະລິບແນບມາ</b><br>
        ລູກຄ້າ: ${escapeHtml(order.customer)} (${escapeHtml(order.phone)})<br>
        ລາຍການ: ${escapeHtml(order.items)}<br>
        ຍອດລວມ: <b>${formatKip(order.total)}</b><br>
        ເວລາ: ${escapeHtml(order.createdAt)}
      </div>
    `;
  }

  document.getElementById('slipModalFoot').style.display = order.status === 'pending' ? 'flex' : 'none';
  document.getElementById('slipModal').classList.add('show');
}

function closeSlip() {
  document.getElementById('slipModal').classList.remove('show');
  activeSlipId = null;
}

function openProductModal(index) {
  const formTitle = document.getElementById('productModalTitle');
  document.getElementById('editProdIndex').value = index;
  if (index >= 0 && products[index]) {
    const p = products[index];
    formTitle.textContent = 'ແກ້ໄຂເມນູ';
    document.getElementById('prodName').value = p.name;
    document.getElementById('prodType').value = p.type;
    document.getElementById('prodPrice').value = p.price;
    document.getElementById('prodImg').value = p.img;
  } else {
    formTitle.textContent = 'ເພີ່ມເມນູໃໝ່';
    document.getElementById('productForm').reset();
  }
  document.getElementById('productModal').classList.add('show');
}

function editProduct(index) {
  openProductModal(index);
}

function deleteProduct(index) {
  products.splice(index, 1);
  saveProducts(products);
  renderAll();
  showToast('ລຶບເມນູແລ້ວ');
}

// Navigation tabs
document.querySelectorAll('.nav-item[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.nav-item[data-tab]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-view').forEach(v => v.classList.add('hidden'));
    document.getElementById('view-' + tab).classList.remove('hidden');
    document.getElementById('sidebar').classList.remove('show');
  });
});

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('show');
});

document.getElementById('closeSlipModal').addEventListener('click', closeSlip);
document.getElementById('slipConfirmBtn').addEventListener('click', () => {
  if (activeSlipId) setOrderStatus(activeSlipId, 'confirmed');
  closeSlip();
});
document.getElementById('slipRejectBtn').addEventListener('click', () => {
  if (activeSlipId) setOrderStatus(activeSlipId, 'rejected');
  closeSlip();
});

document.getElementById('openAddProductBtn').addEventListener('click', () => openProductModal(-1));
document.getElementById('closeProductModal').addEventListener('click', () => document.getElementById('productModal').classList.remove('show'));
document.getElementById('cancelProductBtn').addEventListener('click', () => document.getElementById('productModal').classList.remove('show'));

document.getElementById('productForm').addEventListener('submit', e => {
  e.preventDefault();
  const idx = Number(document.getElementById('editProdIndex').value);
  const item = {
    name: document.getElementById('prodName').value.trim(),
    type: document.getElementById('prodType').value,
    price: Number(document.getElementById('prodPrice').value) || 0,
    img: document.getElementById('prodImg').value.trim()
  };
  if (idx >= 0 && products[idx]) {
    products[idx] = item;
    showToast('ແກ້ໄຂເມນູສຳເລັດແລ້ວ');
  } else {
    products.unshift(item);
    showToast('ເພີ່ມເມນູໃໝ່ສຳເລັດແລ້ວ');
  }
  saveProducts(products);
  renderAll();
  document.getElementById('productModal').classList.remove('show');
});

// History filter & search
document.querySelectorAll('#historyFilterChips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    currentFilter = chip.dataset.filter;
    document.querySelectorAll('#historyFilterChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderHistory();
  });
});

document.getElementById('historySearch').addEventListener('input', e => {
  currentSearch = e.target.value;
  renderHistory();
});

// Logout / Re-login
document.getElementById('logoutBtn').addEventListener('click', () => {
  document.getElementById('loginOverlay').classList.add('show');
});
document.getElementById('reloginBtn').addEventListener('click', () => {
  document.getElementById('loginOverlay').classList.remove('show');
  showToast('ເຂົ້າສູ່ລະບົບ BankADMIN ແລ້ວ');
});

// ອັບເດດອັດຕະໂນມັດເມື່ອລູກຄ້າສັ່ງອາຫານຈາກ index.html ໃນອີກ tab ໜຶ່ງ
window.addEventListener('storage', e => {
  if (e.key === ORDERS_KEY) {
    orders = loadOrders();
    renderAll();
    showToast('ມີອໍເດີ້ໃໝ່ເຂົ້າມາ!');
  }
  if (e.key === PRODUCTS_KEY) {
    products = loadProducts();
    renderAll();
  }
});

renderAll();
