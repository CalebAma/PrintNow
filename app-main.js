// ===== MAIN APP ENTRY =====

function render() {
  const app = document.getElementById('app');
  const { route, currentUser, view } = Store.state;

  let html = '';

  if (route === 'landing') {
    html = renderLanding();
  } else if (route === 'login') {
    html = renderLogin();
  } else if (route === 'register') {
    html = renderRegister();
  } else if (route === 'forgot') {
    html = renderForgot();
  } else if (route === 'app' && currentUser) {
    let content = '';
    if (currentUser.role === 'student') {
      if (view === 'dashboard') content = renderStudentDashboard();
      else if (view === 'upload') content = renderUploadOrder();
      else if (view === 'orders') content = renderOrderHistory();
      else if (view === 'notifications') content = renderNotifications();
      else if (view === 'settings') content = renderSettings();
      else content = renderStudentDashboard();
    } else if (currentUser.role === 'operator') {
      if (view === 'queue') content = renderOperatorDashboard();
      else if (view === 'allorders') content = renderAllOrders();
      else if (view === 'settings') content = renderSettings();
      else content = renderOperatorDashboard();
    } else if (currentUser.role === 'admin') {
      if (view === 'analytics') content = renderAdminAnalytics();
      else if (view === 'users') content = renderAdminUsers();
      else if (view === 'allorders') content = renderAllOrders();
      else if (view === 'shop') content = renderShopSettings();
      else content = renderAdminAnalytics();
    }
    html = renderAppShell(content);
  } else {
    // fallback
    html = renderLanding();
  }

  app.innerHTML = html;
  lucide.createIcons();

  // Update navbar bg on scroll (landing only)
  if (route === 'landing') {
    const navbar = document.getElementById('navbar');
    const updateNav = () => {
      if (!navbar) return;
      if (window.scrollY > 20) {
        navbar.classList.add('bg-navy-900/95', 'backdrop-blur-xl', 'border-b', 'border-white/10');
      } else {
        navbar.classList.remove('bg-navy-900/95', 'backdrop-blur-xl', 'border-b', 'border-white/10');
      }
    };
    window.onscroll = updateNav;
    updateNav();
  } else {
    window.onscroll = null;
  }

  // Wire up auth forms
  wireAuthForms();

  // Draw QR code if modal open
  if (Store.state.qrModalOrder) {
    const canvas = document.getElementById('qr-canvas');
    if (canvas && window.QRCode) {
      QRCode.toCanvas(canvas, Store.state.qrModalOrder.id, { width: 180, margin: 1, color: { dark: '#0f172a', light: '#f8fafc' } });
    }
  }

  // Dark mode toggle on html element
  document.documentElement.classList.toggle('dark', Store.state.darkMode);
}

function wireAuthForms() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.onsubmit = (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-password').value;
      Store.login(email, password);
    };
  }
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.onsubmit = (e) => {
      e.preventDefault();
      Store.register({
        name: document.getElementById('reg-name').value,
        email: document.getElementById('reg-email').value,
        studentId: document.getElementById('reg-sid').value,
        department: document.getElementById('reg-dept').value,
        password: document.getElementById('reg-password').value,
      });
    };
  }
  const forgotForm = document.getElementById('forgot-form');
  if (forgotForm) {
    forgotForm.onsubmit = async (e) => {
      e.preventDefault();
      const email = document.getElementById('forgot-email').value;
      Store.state._resetEmail = email;
      toast('Sending reset link...', 'success');
      await new Promise(r => setTimeout(r, 600));
      Store.set({ _resetSent: true });
    };
  }
}

// ---- Upload flow handlers ----
function handleFileSelect(file) {
  if (!file) return;
  const validExt = /\.(pdf|docx|pptx)$/i.test(file.name);
  if (!validExt) { toast('Only PDF, DOCX, and PPTX files are supported', 'error'); return; }

  const estimatedPages = Math.floor(file.size / 30000) + Math.floor(Math.random() * 10) + 1;
  const fileObj = { name: file.name, size: `${(file.size / 1024 / 1024).toFixed(1)} MB`, pages: estimatedPages };
  Store.set({ uploadFile: fileObj, uploadOpts: { ...Store.state.uploadOpts, pages: estimatedPages } });
  toast(`${file.name} uploaded — ${estimatedPages} pages detected`, 'success');
}

function setUploadOpt(key, value) {
  Store.set({ uploadOpts: { ...Store.state.uploadOpts, [key]: value } });
}

async function placeOrder() {
  const btn = document.getElementById('place-order-btn');
  if (btn) { btn.disabled = true; btn.innerHTML = `<span class="inline-flex items-center gap-2"><span class="w-4 h-4 border-2 border-white/40 border-t-white rounded-full inline-block animate-spin"></span> Processing...</span>`; }
  await new Promise(r => setTimeout(r, 1100));
  const user = Store.state.currentUser;
  const file = Store.state.uploadFile;
  const opts = Store.state.uploadOpts;
  const price = calcPrice(opts);
  const order = Store.addOrder({ userId: user.id, studentName: user.name, fileName: file.name, fileSize: file.size, ...opts, price });
  toast(`Order ${order.id} placed successfully! 🎉`, 'success');
  Store.set({ uploadStep: 0, uploadFile: null, uploadOpts: { color: false, doubleSided: true, copies: 1, binding: 'none', paperSize: 'A4', pages: 0, notes: '' }, view: 'orders' });
}

// ---- QR modal handlers ----
function openQrModal(orderId) {
  const order = Store.state.orders.find(o => o.id === orderId);
  Store.set({ qrModalOrder: order });
}
function closeQrModal(e) {
  if (e) e.stopPropagation();
  Store.set({ qrModalOrder: null });
}

// ---- Drag and drop wiring (re-attached after every render) ----
document.addEventListener('dragover', (e) => {
  if (e.target.closest('#dropzone')) {
    e.preventDefault();
    e.target.closest('#dropzone').classList.add('dropzone-active');
  }
});
document.addEventListener('dragleave', (e) => {
  if (e.target.closest('#dropzone')) {
    e.target.closest('#dropzone').classList.remove('dropzone-active');
  }
});
document.addEventListener('drop', (e) => {
  const dz = e.target.closest('#dropzone');
  if (dz) {
    e.preventDefault();
    dz.classList.remove('dropzone-active');
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }
});

// ---- Init ----
Store.init();
render();
