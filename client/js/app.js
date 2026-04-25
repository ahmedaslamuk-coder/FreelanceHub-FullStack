// app.js - FreelanceHub frontend logic
// handles all UI interactions, API calls, drag and drop, modals

const API = 'http://localhost:3000/api';

// current state
let allServices = [];
let currentFilters = {
  search: '',
  category: 'All',
  sort: 'default',
  maxPrice: 500,
  minRating: 0
};
let selectedService = null;
let pendingAction = null;  // for confirm modal

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');

  if (pageId === 'dashboard') loadDashboard();
}

// ===== TOAST NOTIFICATION =====
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast show ${type}`;
  setTimeout(() => toast.className = 'toast', 3000);
}

// ===== FETCH SERVICES FROM BACKEND =====
async function fetchServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = '<div class="loading"><div class="spinner"></div><p>Loading services...</p></div>';

  try {
    const params = new URLSearchParams();

    if (currentFilters.search) params.append('search', currentFilters.search);
    if (currentFilters.category !== 'All') params.append('category', currentFilters.category);
    if (currentFilters.sort !== 'default') params.append('sort', currentFilters.sort);
    if (currentFilters.maxPrice < 500) params.append('maxPrice', currentFilters.maxPrice);
    if (currentFilters.minRating > 0) params.append('minRating', currentFilters.minRating);

    const res = await fetch(`${API}/services?${params.toString()}`);
    const data = await res.json();

    allServices = data.data;
    renderServices(allServices);
  } catch (err) {
    grid.innerHTML = '<p style="text-align:center;color:#e03c3c;padding:40px">Could not load services. Make sure the server is running.</p>';
    console.error('Error fetching services:', err);
  }
}

// ===== RENDER SERVICE CARDS =====
function renderServices(services) {
  const grid = document.getElementById('servicesGrid');

  if (!services || services.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:#62646a;padding:40px;">No services found matching your filters.</p>';
    return;
  }

  grid.innerHTML = services.map(s => `
    <div class="service-card" 
         draggable="true" 
         data-id="${s.id}"
         ondragstart="handleDragStart(event, ${s.id})"
         onclick="openServiceModal(${s.id})">
      <img src="${s.image}" alt="${s.title}" onerror="this.src='https://via.placeholder.com/400x180?text=FreelanceHub'">
      <div class="card-body">
        <div class="seller-name">@${s.seller}</div>
        <div class="card-title">${s.title}</div>
        <div class="card-rating">
          ★ ${s.rating} <span>(${s.reviews} reviews)</span>
        </div>
        <div class="card-footer">
          <div class="price">From $${s.price}</div>
          <div class="card-actions" onclick="event.stopPropagation()">
            <button class="btn-save" onclick="saveService(${s.id})">♡ Save</button>
            <button class="btn-hire" onclick="confirmHire(${s.id})">Hire</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== OPEN SERVICE DETAIL MODAL =====
async function openServiceModal(id) {
  try {
    const res = await fetch(`${API}/services/${id}`);
    const data = await res.json();
    const s = data.data;
    selectedService = s;

    document.getElementById('modalContent').innerHTML = `
      <img src="${s.image}" alt="${s.title}" onerror="this.src='https://via.placeholder.com/560x220?text=Service'">
      <h2>${s.title}</h2>
      <div class="modal-meta">
        <span>👤 @${s.seller}</span>
        <span>⭐ ${s.rating} (${s.reviews} reviews)</span>
        <span>📦 ${s.deliveryTime}</span>
      </div>
      <p style="color:#62646a;font-size:0.92rem;margin-bottom:10px">${s.description}</p>
      <p style="font-size:0.88rem"><strong>Category:</strong> ${s.category}</p>
      <div class="modal-actions">
        <button class="modal-save" onclick="saveService(${s.id}); closeModal('serviceModal')">♡ Save</button>
        <button class="modal-hire" onclick="confirmHire(${s.id}); closeModal('serviceModal')">Hire – $${s.price}</button>
      </div>
    `;

    document.getElementById('serviceModal').classList.add('open');
  } catch (err) {
    showToast('Could not load service details', 'error');
  }
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ===== SAVE SERVICE =====
async function saveService(id) {
  try {
    const res = await fetch(`${API}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serviceId: id })
    });

    const data = await res.json();

    if (data.success) {
      showToast(`Saved: ${data.data.title}`, 'success');
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Error connecting to server', 'error');
  }
}

// ===== CONFIRM HIRE MODAL =====
function confirmHire(id) {
  const service = allServices.find(s => s.id === id);
  if (!service) return;

  pendingAction = id;

  document.getElementById('confirmBody').innerHTML = `
    <h3>Confirm Hire</h3>
    <p>You are about to hire <strong>${service.title}</strong> for <strong>$${service.price}</strong>.</p>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeModal('confirmModal')">Cancel</button>
      <button class="modal-hire" onclick="hireService(${id})">Confirm Hire</button>
    </div>
  `;

  document.getElementById('confirmModal').classList.add('open');
}

// ===== HIRE SERVICE =====
async function hireService(id) {
  closeModal('confirmModal');
  try {
    const res = await fetch(`${API}/hire`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serviceId: id })
    });

    const data = await res.json();

    if (data.success) {
      showToast(`Hired: ${data.data.title} ✓`, 'success');
    } else {
      showToast(data.message, 'error');
    }
  } catch (err) {
    showToast('Error connecting to server', 'error');
  }
}

// ===== DRAG AND DROP =====
function handleDragStart(event, id) {
  event.dataTransfer.setData('serviceId', id);
  event.target.classList.add('dragging');
  setTimeout(() => event.target.classList.remove('dragging'), 0);
}

function setupDropZones() {
  document.querySelectorAll('.drop-zone').forEach(zone => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
      zone.classList.add('dragover');
    });

    zone.addEventListener('dragleave', () => {
      zone.classList.remove('dragover');
    });

    zone.addEventListener('drop', async (e) => {
      e.preventDefault();
      zone.classList.remove('dragover');

      const id = parseInt(e.dataTransfer.getData('serviceId'));
      const action = zone.dataset.action;

      if (action === 'save') {
        await saveService(id);
      } else if (action === 'hire') {
        await hireService(id);
      }

      loadDashboard();
    });
  });
}

// ===== LOAD DASHBOARD =====
async function loadDashboard() {
  try {
    const [savedRes, hiredRes] = await Promise.all([
      fetch(`${API}/saved`),
      fetch(`${API}/hired`)
    ]);

    const savedData = await savedRes.json();
    const hiredData = await hiredRes.json();

    const saved = savedData.data || [];
    const hired = hiredData.data || [];

    // update stats
    document.getElementById('statSaved').textContent = saved.length;
    document.getElementById('statHired').textContent = hired.length;
    document.getElementById('statTotal').textContent = allServices.length;

    // render saved list
    const savedList = document.getElementById('savedList');
    if (saved.length === 0) {
      savedList.innerHTML = '<div class="drop-zone-empty">Drag & drop services here to save them</div>';
    } else {
      savedList.innerHTML = saved.map(s => `
        <div class="dashboard-item">
          <img src="${s.image}" alt="${s.title}">
          <div class="dashboard-item-info">
            <h4>${s.title}</h4>
            <p>$${s.price} · @${s.seller}</p>
          </div>
          <span class="badge saved">Saved</span>
        </div>
      `).join('');
    }

    // render hired list
    const hiredList = document.getElementById('hiredList');
    if (hired.length === 0) {
      hiredList.innerHTML = '<div class="drop-zone-empty">Drag & drop services here to hire them</div>';
    } else {
      hiredList.innerHTML = hired.map(s => `
        <div class="dashboard-item">
          <img src="${s.image}" alt="${s.title}">
          <div class="dashboard-item-info">
            <h4>${s.title}</h4>
            <p>$${s.price} · ${s.status}</p>
          </div>
          <span class="badge hired">Hired</span>
        </div>
      `).join('');
    }

  } catch (err) {
    console.error('Dashboard error:', err);
    showToast('Failed to load dashboard', 'error');
  }
}

// ===== SEARCH =====
document.getElementById('searchInput').addEventListener('input', (e) => {
  currentFilters.search = e.target.value;
  fetchServices();
});

document.getElementById('heroSearch').addEventListener('input', (e) => {
  document.getElementById('searchInput').value = e.target.value;
  currentFilters.search = e.target.value;
});

document.getElementById('heroSearchBtn').addEventListener('click', () => {
  showPage('services');
  fetchServices();
});

// ===== CATEGORY PILLS =====
document.querySelectorAll('.category-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    currentFilters.category = pill.dataset.category;
    fetchServices();
  });
});

// ===== SORT + FILTER =====
document.getElementById('sortSelect').addEventListener('change', (e) => {
  currentFilters.sort = e.target.value;
  fetchServices();
});

document.getElementById('ratingFilter').addEventListener('change', (e) => {
  currentFilters.minRating = e.target.value;
  fetchServices();
});

document.getElementById('priceRange').addEventListener('input', (e) => {
  currentFilters.maxPrice = e.target.value;
  document.getElementById('priceLabel').textContent = `Max: $${e.target.value}`;
  fetchServices();
});

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  fetchServices();
  setupDropZones();
  showPage('home');
});
