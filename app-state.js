// ===== STATE MANAGEMENT =====
// Simple global store + localStorage persistence + pub/sub render trigger

const Store = {
  state: {
    currentUser: null,
    route: 'landing', // landing | login | register | forgot | app
    view: 'dashboard', // dashboard | upload | orders | notifications | settings | queue | allorders | analytics | users | shop
    orders: [],
    notifications: [],
    darkMode: false,
    mobileSidebarOpen: false,
    uploadStep: 0,
    uploadFile: null,
    uploadOpts: { color: false, doubleSided: true, copies: 1, binding: 'none', paperSize: 'A4', pages: 0, notes: '' },
    ordersFilter: 'all',
    ordersSearch: '',
    qrModalOrder: null,
    faqOpen: null,
  },

  init() {
    const saved = localStorage.getItem('printnow_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.state.orders = parsed.orders || INITIAL_ORDERS;
        this.state.notifications = parsed.notifications || INITIAL_NOTIFICATIONS;
        this.state.darkMode = parsed.darkMode || false;
      } catch (e) {
        this.state.orders = INITIAL_ORDERS;
        this.state.notifications = INITIAL_NOTIFICATIONS;
      }
    } else {
      this.state.orders = [...INITIAL_ORDERS];
      this.state.notifications = [...INITIAL_NOTIFICATIONS];
    }
    const savedUser = localStorage.getItem('printnow_user');
    if (savedUser) {
      try {
        this.state.currentUser = JSON.parse(savedUser);
        this.state.route = 'app';
      } catch (e) {}
    }
  },

  persist() {
    localStorage.setItem('printnow_data', JSON.stringify({
      orders: this.state.orders,
      notifications: this.state.notifications,
      darkMode: this.state.darkMode,
    }));
    if (this.state.currentUser) {
      localStorage.setItem('printnow_user', JSON.stringify(this.state.currentUser));
    } else {
      localStorage.removeItem('printnow_user');
    }
  },

  set(patch) {
    Object.assign(this.state, patch);
    this.persist();
    render();
  },

  // ---- actions ----
  login(email, password) {
    const user = USERS.find(u => u.email === email && (u.password === password || password === 'any'));
    if (user) {
      this.set({ currentUser: user, route: 'app', view: user.role === 'student' ? 'dashboard' : user.role === 'operator' ? 'queue' : 'analytics' });
      toast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
      return true;
    }
    toast('Invalid email or password', 'error');
    return false;
  },

  register(data) {
    if (data.password.length < 6) { toast('Password must be at least 6 characters', 'error'); return false; }
    const newUser = { id: 'u' + Date.now(), name: data.name, email: data.email, studentId: data.studentId, department: data.department, role: 'student', avatar: data.name.trim().slice(0, 2).toUpperCase(), joinDate: new Date().toISOString().slice(0, 10) };
    USERS.push(newUser);
    this.set({ currentUser: newUser, route: 'app', view: 'dashboard' });
    toast('Account created! Welcome to PrintNow 🎉', 'success');
    return true;
  },

  logout() {
    this.set({ currentUser: null, route: 'landing', view: 'dashboard' });
    toast('Signed out', 'success');
  },

  addOrder(order) {
    const newOrder = {
      ...order,
      id: 'ORD-2024-' + String(this.state.orders.length + 6).padStart(3, '0'),
      status: 'pending',
      createdAt: new Date().toISOString(),
      estimatedReady: new Date(Date.now() + 45 * 60000).toISOString(),
    };
    const notif = { id: 'n' + Date.now(), userId: order.userId, orderId: newOrder.id, message: `Order ${newOrder.id} received — we'll start printing shortly.`, type: 'received', time: 'Just now', read: false };
    this.set({
      orders: [newOrder, ...this.state.orders],
      notifications: [notif, ...this.state.notifications],
    });
    return newOrder;
  },

  updateOrderStatus(orderId, status) {
    const order = this.state.orders.find(o => o.id === orderId);
    const msgs = { printing: 'Printing started', ready: 'Ready for pickup!', collected: 'Collected — thank you!' };
    const orders = this.state.orders.map(o => o.id === orderId ? { ...o, status } : o);
    let notifications = this.state.notifications;
    if (msgs[status] && order) {
      const notif = { id: 'n' + Date.now(), userId: order.userId, orderId, message: `${orderId}: ${msgs[status]}`, type: status, time: 'Just now', read: false };
      notifications = [notif, ...notifications];
    }
    this.set({ orders, notifications });
  },

  markAllRead() {
    const uid = this.state.currentUser?.id;
    this.set({ notifications: this.state.notifications.map(n => n.userId === uid ? { ...n, read: true } : n) });
  },

  navigate(view) {
    this.set({ view, mobileSidebarOpen: false });
  },
};

// ===== TOAST SYSTEM =====
function toast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  const colors = {
    success: 'bg-white border-emerald-200 text-emerald-700',
    error: 'bg-white border-red-200 text-red-700',
  };
  const icons = { success: 'check-circle', error: 'x-circle' };
  el.className = `toast-enter flex items-center gap-2 px-4 py-3 rounded-xl border shadow-lg text-sm font-medium ${colors[type]}`;
  el.innerHTML = `<i data-lucide="${icons[type]}" class="w-4 h-4 flex-shrink-0"></i><span>${message}</span>`;
  container.appendChild(el);
  lucide.createIcons();
  setTimeout(() => {
    el.style.transition = 'opacity .3s, transform .3s';
    el.style.opacity = '0';
    el.style.transform = 'translateX(20px)';
    setTimeout(() => el.remove(), 300);
  }, 3000);
}
