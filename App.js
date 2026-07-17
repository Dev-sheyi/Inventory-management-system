// Sample in-memory data — replace with real API calls once the backend exists.

const sampleProducts = [
  { id: 1, name: 'Basmati Rice 5kg', sku: 'PRD-1001', category: 'Grocery', supplier: 'Lagos Foods Ltd', quantity: 120, reorderPoint: 30 },
  { id: 2, name: 'Vegetable Oil 1L', sku: 'PRD-1002', category: 'Grocery', supplier: 'Sunrise Distributors', quantity: 18, reorderPoint: 25 },
  { id: 3, name: 'Bathing Soap (Pack of 6)', sku: 'PRD-1003', category: 'Toiletries', supplier: 'CleanCo Nigeria', quantity: 0, reorderPoint: 20 },
  { id: 4, name: 'Bottled Water 75cl (Carton)', sku: 'PRD-1004', category: 'Beverages', supplier: 'AquaPure', quantity: 60, reorderPoint: 15 },
];

const sampleSuppliers = [
  { id: 1, name: 'Lagos Foods Ltd', contact: 'Adaeze Nwosu', email: 'adaeze@lagosfoods.com', phone: '+234 801 234 5678', products: 12 },
  { id: 2, name: 'Sunrise Distributors', contact: 'Tunde Bakare', email: 'tunde@sunrisedist.com', phone: '+234 802 345 6789', products: 8 },
  { id: 3, name: 'CleanCo Nigeria', contact: 'Ifeoma Chukwu', email: 'ifeoma@cleanco.ng', phone: '+234 803 456 7890', products: 5 },
];

function stockStatus(product) {
  if (product.quantity === 0) return { label: 'Out of Stock', className: 'badge-out-of-stock' };
  if (product.quantity <= product.reorderPoint) return { label: 'Low Stock', className: 'badge-low-stock' };
  return { label: 'In Stock', className: 'badge-in-stock' };
}

// ---------- Highlight the active sidebar link ----------
document.addEventListener('includes:loaded', () => {
  const currentPage = document.body.getAttribute('data-page');
  if (!currentPage) return;

  document.querySelectorAll('.sidebar-nav a').forEach(link => {
    if (link.getAttribute('data-page') === currentPage) {
      link.classList.add('active');
    }
  });
});

// ---------- Dashboard ----------

const summaryCardsContainer = document.getElementById('summary-cards');

if (summaryCardsContainer) {
  renderDashboard();
}

function renderDashboard() {
  const totalProducts = sampleProducts.length;
  const lowStockItems = sampleProducts.filter(p => p.quantity > 0 && p.quantity <= p.reorderPoint);
  const outOfStockItems = sampleProducts.filter(p => p.quantity === 0);
  const totalSuppliers = sampleSuppliers.length;

  summaryCardsContainer.innerHTML = `
    <div class="summary-card">
      <h4>Total Products</h4>
      <div class="summary-value">${totalProducts}</div>
    </div>
    <div class="summary-card ${lowStockItems.length > 0 ? 'alert-border' : ''}">
      <h4>Low Stock Items</h4>
      <div class="summary-value">${lowStockItems.length}</div>
    </div>
    <div class="summary-card ${outOfStockItems.length > 0 ? 'alert-border' : ''}">
      <h4>Out of Stock</h4>
      <div class="summary-value">${outOfStockItems.length}</div>
    </div>
    <div class="summary-card">
      <h4>Total Suppliers</h4>
      <div class="summary-value">${totalSuppliers}</div>
    </div>
  `;

  renderStockBarChart();
  renderDashboardAlerts([...outOfStockItems, ...lowStockItems]);
}

function renderStockBarChart() {
  const chart = document.getElementById('stock-bar-chart');
  const maxQuantity = Math.max(...sampleProducts.map(p => p.quantity), 1);

  chart.innerHTML = sampleProducts.map(product => {
    const status = stockStatus(product);
    const barClass = status.className === 'badge-out-of-stock'
      ? 'bar-out'
      : status.className === 'badge-low-stock'
        ? 'bar-low'
        : '';
    const heightPercent = Math.max((product.quantity / maxQuantity) * 100, 2);

    return `
      <div class="bar-group">
        <div class="bar ${barClass}" style="height:${heightPercent}%;"></div>
        <span>${product.name.split(' ')[0]}</span>
      </div>
    `;
  }).join('');
}

function renderDashboardAlerts(items) {
  const list = document.getElementById('dashboard-alert-list');

  if (items.length === 0) {
    list.innerHTML = '<li class="alert-empty">Nothing needs attention right now.</li>';
    return;
  }

  list.innerHTML = items.map(product => {
    const status = stockStatus(product);
    const rowClass = status.className === 'badge-out-of-stock' ? 'out-of-stock' : 'low-stock';

    return `
      <li class="alert-item ${rowClass}">
        <span>${product.name}</span>
        <span class="badge ${status.className}">${status.label}</span>
      </li>
    `;
  }).join('');
}

// ---------- Products table ----------

const productsTableBody = document.getElementById('products-table-body');

if (productsTableBody) {
  renderProductsTable(sampleProducts);

  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLowerCase();
      const filtered = sampleProducts.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.supplier.toLowerCase().includes(term)
      );
      renderProductsTable(filtered);
    });
  }
}

function renderProductsTable(products) {
  productsTableBody.innerHTML = '';

  if (products.length === 0) {
    productsTableBody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#888;">No products found.</td></tr>';
    return;
  }

  products.forEach(product => {
    const status = stockStatus(product);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.sku}</td>
      <td>${product.category}</td>
      <td>${product.supplier}</td>
      <td>${product.quantity}</td>
      <td><span class="badge ${status.className}">${status.label}</span></td>
      <td class="table-actions">
        <button class="action-edit" onclick="window.location.href='product-form.html?id=${product.id}'">Edit</button>
        <button class="action-delete" data-id="${product.id}">Delete</button>
      </td>
    `;
    productsTableBody.appendChild(row);
  });

  productsTableBody.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      // NOTE: this only removes the row on the page.
      // Once the backend exists, this should call a DELETE endpoint too.
      if (confirm('Delete this product?')) {
        btn.closest('tr').remove();
      }
    });
  });
}

// ---------- Suppliers table ----------

const suppliersTableBody = document.getElementById('suppliers-table-body');

if (suppliersTableBody) {
  renderSuppliersTable(sampleSuppliers);

  const searchInput = document.getElementById('supplier-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLowerCase();
      const filtered = sampleSuppliers.filter(s =>
        s.name.toLowerCase().includes(term) ||
        s.contact.toLowerCase().includes(term)
      );
      renderSuppliersTable(filtered);
    });
  }
}

function renderSuppliersTable(suppliers) {
  suppliersTableBody.innerHTML = '';

  if (suppliers.length === 0) {
    suppliersTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#888;">No suppliers found.</td></tr>';
    return;
  }

  suppliers.forEach(supplier => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${supplier.name}</td>
      <td>${supplier.contact}</td>
      <td>${supplier.email}</td>
      <td>${supplier.phone}</td>
      <td>${supplier.products}</td>
      <td class="table-actions">
        <button class="action-edit" onclick="window.location.href='supplier-form.html?id=${supplier.id}'">Edit</button>
        <button class="action-delete" data-id="${supplier.id}">Delete</button>
      </td>
    `;
    suppliersTableBody.appendChild(row);
  });

  suppliersTableBody.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this supplier?')) {
        btn.closest('tr').remove();
      }
    });
  });
}

// ---------- Product form ----------

const productForm = document.getElementById('product-form');

if (productForm) {
  productForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // NOTE: this only confirms on the page.
    // Once the backend exists, replace this with a real API call
    // (POST to create a new product, PUT/PATCH to update an existing one).
    alert('Product saved (placeholder). Connect this to your backend to persist it.');
    window.location.href = 'products.html';
  });
}

// ---------- Supplier form ----------

const supplierForm = document.getElementById('supplier-form');

if (supplierForm) {
  supplierForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Supplier saved (placeholder). Connect this to your backend to persist it.');
    window.location.href = 'suppliers.html';
  });
}


// Sample in-memory data — replace with real API calls once the backend exists.

const sampleProducts = [
  { id: 1, name: 'Basmati Rice 5kg', sku: 'PRD-1001', category: 'Grocery', supplier: 'Lagos Foods Ltd', quantity: 120, reorderPoint: 30, price: 8500 },
  { id: 2, name: 'Vegetable Oil 1L', sku: 'PRD-1002', category: 'Grocery', supplier: 'Sunrise Distributors', quantity: 18, reorderPoint: 25, price: 2300 },
  { id: 3, name: 'Bathing Soap (Pack of 6)', sku: 'PRD-1003', category: 'Toiletries', supplier: 'CleanCo Nigeria', quantity: 0, reorderPoint: 20, price: 3200 },
  { id: 4, name: 'Bottled Water 75cl (Carton)', sku: 'PRD-1004', category: 'Beverages', supplier: 'AquaPure', quantity: 60, reorderPoint: 15, price: 1800 },
];

const sampleSuppliers = [
  { id: 1, name: 'Lagos Foods Ltd', contact: 'Adaeze Nwosu', email: 'adaeze@lagosfoods.com', phone: '+234 801 234 5678', products: 12 },
  { id: 2, name: 'Sunrise Distributors', contact: 'Tunde Bakare', email: 'tunde@sunrisedist.com', phone: '+234 802 345 6789', products: 8 },
  { id: 3, name: 'CleanCo Nigeria', contact: 'Ifeoma Chukwu', email: 'ifeoma@cleanco.ng', phone: '+234 803 456 7890', products: 5 },
];

function stockStatus(product) {
  if (product.quantity === 0) return { label: 'Out of Stock', className: 'badge-out-of-stock' };
  if (product.quantity <= product.reorderPoint) return { label: 'Low Stock', className: 'badge-low-stock' };
  return { label: 'In Stock', className: 'badge-in-stock' };
}

function formatCurrency(amount) {
  return '\u20a6' + amount.toLocaleString('en-NG');
}

// ---------- Alert banner (shown on dashboard, products, stock movement, sales) ----------

document.addEventListener('includes:loaded', () => {
  renderAlertBanner();
});

function renderAlertBanner() {
  const slot = document.getElementById('alert-banner-slot');
  if (!slot) return;

  const outOfStock = sampleProducts.filter(p => p.quantity === 0);
  const lowStock = sampleProducts.filter(p => p.quantity > 0 && p.quantity <= p.reorderPoint);

  if (outOfStock.length === 0 && lowStock.length === 0) {
    slot.innerHTML = '';
    return;
  }

  const parts = [];
  if (outOfStock.length > 0) {
    parts.push(`${outOfStock.length} item${outOfStock.length > 1 ? 's' : ''} out of stock`);
  }
  if (lowStock.length > 0) {
    parts.push(`${lowStock.length} item${lowStock.length > 1 ? 's' : ''} running low`);
  }

  const severity = outOfStock.length > 0 ? 'banner-danger' : 'banner-warning';

  slot.innerHTML = `
    <div class="alert-banner ${severity}">
      <span>${parts.join(' · ')} — <a href="alerts.html">view alerts</a></span>
      <button class="alert-banner-close" aria-label="Dismiss">&times;</button>
    </div>
  `;

  slot.querySelector('.alert-banner-close').addEventListener('click', () => {
    slot.innerHTML = '';
  });
}

// ---------- Alerts page ----------

const alertsPageList = document.getElementById('alerts-page-list');

if (alertsPageList) {
  renderAlertsPage('all');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderAlertsPage(btn.getAttribute('data-filter'));
    });
  });
}

function renderAlertsPage(filter) {
  const outOfStock = sampleProducts.filter(p => p.quantity === 0);
  const lowStock = sampleProducts.filter(p => p.quantity > 0 && p.quantity <= p.reorderPoint);

  let items = [...outOfStock, ...lowStock];
  if (filter === 'out') items = outOfStock;
  if (filter === 'low') items = lowStock;

  if (items.length === 0) {
    alertsPageList.innerHTML = '<li class="alert-empty">No alerts in this category.</li>';
    return;
  }

  alertsPageList.innerHTML = items.map(product => {
    const status = stockStatus(product);
    const rowClass = status.className === 'badge-out-of-stock' ? 'out-of-stock' : 'low-stock';

    return `
      <li class="alert-item ${rowClass}">
        <span>${product.name} <span style="color:#888;">(${product.supplier})</span></span>
        <span class="badge ${status.className}">${status.label}</span>
      </li>
    `;
  }).join('');
}

// ---------- Stock movement page ----------

const movementForm = document.getElementById('stock-movement-form');
const movementHistory = [];

if (movementForm) {
  const productSelect = document.getElementById('movement-product');
  productSelect.innerHTML = sampleProducts.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  document.getElementById('movement-date').valueAsDate = new Date();

  renderStockSnapshot();
  renderMovementHistory();

  movementForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const productId = Number(productSelect.value);
    const product = sampleProducts.find(p => p.id === productId);
    const type = document.getElementById('movement-type').value;
    const quantity = Number(document.getElementById('movement-quantity').value);
    const date = document.getElementById('movement-date').value;
    const note = document.getElementById('movement-note').value.trim();

    // NOTE: this only updates in-memory data for this page session.
    // Once the backend exists, this should call a real API to persist
    // the movement and update stock levels server-side.
    if (type === 'in') {
      product.quantity += quantity;
    } else if (type === 'out') {
      product.quantity = Math.max(0, product.quantity - quantity);
    } else {
      product.quantity = quantity;
    }

    movementHistory.unshift({ date, productName: product.name, type, quantity, note });

    renderStockSnapshot();
    renderMovementHistory();
    renderAlertBanner();
    movementForm.reset();
    document.getElementById('movement-date').valueAsDate = new Date();
  });
}

function renderStockSnapshot() {
  const list = document.getElementById('stock-snapshot-list');
  if (!list) return;

  list.innerHTML = sampleProducts.map(product => {
    const status = stockStatus(product);
    return `
      <li class="alert-item ${status.className === 'badge-out-of-stock' ? 'out-of-stock' : status.className === 'badge-low-stock' ? 'low-stock' : ''}">
        <span>${product.name}</span>
        <span>${product.quantity} in stock</span>
      </li>
    `;
  }).join('');
}

function renderMovementHistory() {
  const body = document.getElementById('movement-history-body');
  if (!body) return;

  if (movementHistory.length === 0) {
    body.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#888;">No movements recorded this session yet.</td></tr>';
    return;
  }

  const typeLabels = { in: 'Stock In', out: 'Stock Out', adjustment: 'Adjustment' };

  body.innerHTML = movementHistory.map(m => `
    <tr>
      <td>${m.date}</td>
      <td>${m.productName}</td>
      <td>${typeLabels[m.type]}</td>
      <td>${m.quantity}</td>
      <td>${m.note || '—'}</td>
    </tr>
  `).join('');
}

// ---------- Sales page ----------

const salesForm = document.getElementById('sales-form');
const salesHistory = [];

if (salesForm) {
  const productSelect = document.getElementById('sale-product');
  productSelect.innerHTML = sampleProducts.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
  document.getElementById('sale-date').valueAsDate = new Date();

  updateSalePriceAndTotal();
  renderSalesSummary();
  renderSalesHistory();

  productSelect.addEventListener('change', updateSalePriceAndTotal);
  document.getElementById('sale-quantity').addEventListener('input', updateSalePriceAndTotal);

  function updateSalePriceAndTotal() {
    const product = sampleProducts.find(p => p.id === Number(productSelect.value));
    const quantity = Number(document.getElementById('sale-quantity').value) || 0;
    const priceField = document.getElementById('sale-price');
    const totalField = document.getElementById('sale-total');

    priceField.value = product ? product.price : 0;
    totalField.value = product ? formatCurrency(product.price * quantity) : formatCurrency(0);
  }

  salesForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const product = sampleProducts.find(p => p.id === Number(productSelect.value));
    const quantity = Number(document.getElementById('sale-quantity').value);

    if (quantity > product.quantity) {
      alert(`Only ${product.quantity} units of ${product.name} are in stock.`);
      return;
    }

    const date = document.getElementById('sale-date').value;
    const customer = document.getElementById('sale-customer').value.trim() || 'Walk-in customer';
    const total = product.price * quantity;

    // NOTE: this only updates in-memory data for this page session.
    // Once the backend exists, this should call a real API to record
    // the sale and deduct stock server-side.
    product.quantity -= quantity;
    salesHistory.unshift({ date, productName: product.name, quantity, price: product.price, total, customer });

    renderSalesSummary();
    renderSalesHistory();
    renderAlertBanner();
    salesForm.reset();
    document.getElementById('sale-date').valueAsDate = new Date();
    updateSalePriceAndTotal();
  });
}

function renderSalesSummary() {
  const list = document.getElementById('sales-summary-list');
  if (!list) return;

  const todayTotal = salesHistory.reduce((sum, s) => sum + s.total, 0);
  const todayCount = salesHistory.length;

  list.innerHTML = `
    <li class="alert-item"><span>Sales recorded this session</span><span>${todayCount}</span></li>
    <li class="alert-item"><span>Total value</span><span>${formatCurrency(todayTotal)}</span></li>
  `;
}

function renderSalesHistory() {
  const body = document.getElementById('sales-history-body');
  if (!body) return;

  if (salesHistory.length === 0) {
    body.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#888;">No sales recorded this session yet.</td></tr>';
    return;
  }

  body.innerHTML = salesHistory.map(s => `
    <tr>
      <td>${s.date}</td>
      <td>${s.productName}</td>
      <td>${s.quantity}</td>
      <td>${formatCurrency(s.price)}</td>
      <td>${formatCurrency(s.total)}</td>
      <td>${s.customer}</td>
    </tr>
  `).join('');
}

// ---------- Reports page ----------

const reportSummaryCards = document.getElementById('report-summary-cards');

if (reportSummaryCards) {
  renderReports();
}

function renderReports() {
  const totalStockValue = sampleProducts.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const totalUnits = sampleProducts.reduce((sum, p) => sum + p.quantity, 0);
  const categories = [...new Set(sampleProducts.map(p => p.category))];

  reportSummaryCards.innerHTML = `
    <div class="summary-card">
      <h4>Total Stock Value</h4>
      <div class="summary-value">${formatCurrency(totalStockValue)}</div>
    </div>
    <div class="summary-card">
      <h4>Total Units in Stock</h4>
      <div class="summary-value">${totalUnits}</div>
    </div>
    <div class="summary-card">
      <h4>Product Categories</h4>
      <div class="summary-value">${categories.length}</div>
    </div>
    <div class="summary-card">
      <h4>Active Products</h4>
      <div class="summary-value">${sampleProducts.length}</div>
    </div>
  `;

  const chart = document.getElementById('stock-value-chart');
  const values = sampleProducts.map(p => p.price * p.quantity);
  const maxValue = Math.max(...values, 1);

  chart.innerHTML = sampleProducts.map(product => {
    const value = product.price * product.quantity;
    const heightPercent = Math.max((value / maxValue) * 100, 2);
    return `
      <div class="bar-group">
        <div class="bar" style="height:${heightPercent}%;"></div>
        <span>${product.name.split(' ')[0]}</span>
      </div>
    `;
  }).join('');

  const categoryList = document.getElementById('category-breakdown-list');
  categoryList.innerHTML = categories.map(category => {
    const productsInCategory = sampleProducts.filter(p => p.category === category);
    const categoryValue = productsInCategory.reduce((sum, p) => sum + p.price * p.quantity, 0);
    return `
      <li class="alert-item">
        <span>${category}</span>
        <span>${formatCurrency(categoryValue)}</span>
      </li>
    `;
  }).join('');

  const reportsTableBody = document.getElementById('reports-table-body');
  reportsTableBody.innerHTML = sampleProducts.map(product => {
    const status = stockStatus(product);
    return `
      <tr>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>${product.quantity}</td>
        <td>${formatCurrency(product.price)}</td>
        <td>${formatCurrency(product.price * product.quantity)}</td>
        <td><span class="badge ${status.className}">${status.label}</span></td>
      </tr>
    `;
  }).join('');
}

// ---------- Highlight the active sidebar link ----------
document.addEventListener('includes:loaded', () => {
  const currentPage = document.body.getAttribute('data-page');
  if (!currentPage) return;

  document.querySelectorAll('.sidebar-nav a').forEach(link => {
    if (link.getAttribute('data-page') === currentPage) {
      link.classList.add('active');
    }
  });
});

// ---------- Dashboard ----------

const summaryCardsContainer = document.getElementById('summary-cards');

if (summaryCardsContainer) {
  renderDashboard();
}

function renderDashboard() {
  const totalProducts = sampleProducts.length;
  const lowStockItems = sampleProducts.filter(p => p.quantity > 0 && p.quantity <= p.reorderPoint);
  const outOfStockItems = sampleProducts.filter(p => p.quantity === 0);
  const totalSuppliers = sampleSuppliers.length;

  summaryCardsContainer.innerHTML = `
    <div class="summary-card">
      <h4>Total Products</h4>
      <div class="summary-value">${totalProducts}</div>
    </div>
    <div class="summary-card ${lowStockItems.length > 0 ? 'alert-border' : ''}">
      <h4>Low Stock Items</h4>
      <div class="summary-value">${lowStockItems.length}</div>
    </div>
    <div class="summary-card ${outOfStockItems.length > 0 ? 'alert-border' : ''}">
      <h4>Out of Stock</h4>
      <div class="summary-value">${outOfStockItems.length}</div>
    </div>
    <div class="summary-card">
      <h4>Total Suppliers</h4>
      <div class="summary-value">${totalSuppliers}</div>
    </div>
  `;

  renderStockBarChart();
  renderDashboardAlerts([...outOfStockItems, ...lowStockItems]);
}

function renderStockBarChart() {
  const chart = document.getElementById('stock-bar-chart');
  const maxQuantity = Math.max(...sampleProducts.map(p => p.quantity), 1);

  chart.innerHTML = sampleProducts.map(product => {
    const status = stockStatus(product);
    const barClass = status.className === 'badge-out-of-stock'
      ? 'bar-out'
      : status.className === 'badge-low-stock'
        ? 'bar-low'
        : '';
    const heightPercent = Math.max((product.quantity / maxQuantity) * 100, 2);

    return `
      <div class="bar-group">
        <div class="bar ${barClass}" style="height:${heightPercent}%;"></div>
        <span>${product.name.split(' ')[0]}</span>
      </div>
    `;
  }).join('');
}

function renderDashboardAlerts(items) {
  const list = document.getElementById('dashboard-alert-list');

  if (items.length === 0) {
    list.innerHTML = '<li class="alert-empty">Nothing needs attention right now.</li>';
    return;
  }

  list.innerHTML = items.map(product => {
    const status = stockStatus(product);
    const rowClass = status.className === 'badge-out-of-stock' ? 'out-of-stock' : 'low-stock';

    return `
      <li class="alert-item ${rowClass}">
        <span>${product.name}</span>
        <span class="badge ${status.className}">${status.label}</span>
      </li>
    `;
  }).join('');
}

// ---------- Products table ----------

const productsTableBody = document.getElementById('products-table-body');

if (productsTableBody) {
  renderProductsTable(sampleProducts);

  const searchInput = document.getElementById('product-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLowerCase();
      const filtered = sampleProducts.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.supplier.toLowerCase().includes(term)
      );
      renderProductsTable(filtered);
    });
  }
}

function renderProductsTable(products) {
  productsTableBody.innerHTML = '';

  if (products.length === 0) {
    productsTableBody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:#888;">No products found.</td></tr>';
    return;
  }

  products.forEach(product => {
    const status = stockStatus(product);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.sku}</td>
      <td>${product.category}</td>
      <td>${product.supplier}</td>
      <td>${product.quantity}</td>
      <td><span class="badge ${status.className}">${status.label}</span></td>
      <td class="table-actions">
        <button class="action-edit" onclick="window.location.href='product-form.html?id=${product.id}'">Edit</button>
        <button class="action-delete" data-id="${product.id}">Delete</button>
      </td>
    `;
    productsTableBody.appendChild(row);
  });

  productsTableBody.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      // NOTE: this only removes the row on the page.
      // Once the backend exists, this should call a DELETE endpoint too.
      if (confirm('Delete this product?')) {
        btn.closest('tr').remove();
      }
    });
  });
}

// ---------- Suppliers table ----------

const suppliersTableBody = document.getElementById('suppliers-table-body');

if (suppliersTableBody) {
  renderSuppliersTable(sampleSuppliers);

  const searchInput = document.getElementById('supplier-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.trim().toLowerCase();
      const filtered = sampleSuppliers.filter(s =>
        s.name.toLowerCase().includes(term) ||
        s.contact.toLowerCase().includes(term)
      );
      renderSuppliersTable(filtered);
    });
  }
}

function renderSuppliersTable(suppliers) {
  suppliersTableBody.innerHTML = '';

  if (suppliers.length === 0) {
    suppliersTableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#888;">No suppliers found.</td></tr>';
    return;
  }

  suppliers.forEach(supplier => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${supplier.name}</td>
      <td>${supplier.contact}</td>
      <td>${supplier.email}</td>
      <td>${supplier.phone}</td>
      <td>${supplier.products}</td>
      <td class="table-actions">
        <button class="action-edit" onclick="window.location.href='supplier-form.html?id=${supplier.id}'">Edit</button>
        <button class="action-delete" data-id="${supplier.id}">Delete</button>
      </td>
    `;
    suppliersTableBody.appendChild(row);
  });

  suppliersTableBody.querySelectorAll('.action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this supplier?')) {
        btn.closest('tr').remove();
      }
    });
  });
}

// ---------- Product form ----------

const productForm = document.getElementById('product-form');

if (productForm) {
  productForm.addEventListener('submit', function (e) {
    e.preventDefault();
    // NOTE: this only confirms on the page.
    // Once the backend exists, replace this with a real API call
    // (POST to create a new product, PUT/PATCH to update an existing one).
    alert('Product saved (placeholder). Connect this to your backend to persist it.');
    window.location.href = 'products.html';
  });
}

// ---------- Supplier form ----------

const supplierForm = document.getElementById('supplier-form');

if (supplierForm) {
  supplierForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Supplier saved (placeholder). Connect this to your backend to persist it.');
    window.location.href = 'suppliers.html';
  });
}