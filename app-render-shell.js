// ===== RENDER: APP SHELL (sidebar / topnav / shared bits) =====

function statusBadge(status) {
  const map = {
    pending: { label: 'Pending', cls: 'bg-amber-100 text-amber-700', dot: '#d97706' },
    printing: { label: 'Printing', cls: 'bg-blue-100 text-blue-700', dot: '#2563eb' },
    ready: { label: 'Ready', cls: 'bg-emerald-100 text-emerald-700', dot: '#059669' },
    collected: { label: 'Collected', cls: 'bg-slate-100 text-slate-600', dot: '#94a3b8' },
  };
  const s = map[status] || map.pending;
  return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${s.cls}">
    <span class="w-1.5 h-1.5 rounded-full inline-block" style="background:${s.dot}"></span>${s.label}
  </span>`;
}

const STUDENT_LINKS = [
  { icon: 'layout-dashboard', label: 'Dashboard', view: 'dashboard' },
  { icon: 'upload', label: 'New Print Order', view: 'upload' },
  { icon: 'clipboard-list', label: 'My Orders', view: 'orders' },
  { icon: 'bell', label: 'Notifications', view: 'notifications' },
  { icon: 'settings', label: 'Settings', view: 'settings' },
];
const OPERATOR_LINKS = [
  { icon: 'layout-dashboard', label: 'Queue', view: 'queue' },
  { icon: 'clipboard-list', label: 'All Orders', view: 'allorders' },
  { icon: 'settings', label: 'Settings', view: 'settings' },
];
const ADMIN_LINKS = [
  { icon: 'bar-chart-2', label: 'Analytics', view: 'analytics' },
  { icon: 'users', label: 'Users', view: 'users' },
  { icon: 'clipboard-list', label: 'All Orders', view: 'allorders' },
  { icon: 'store', label: 'Shop Settings', view: 'shop' },
];

function renderSidebar() {
  const user = Store.state.currentUser;
  const links = user.role === 'admin' ? ADMIN_LINKS : user.role === 'operator' ? OPERATOR_LINKS : STUDENT_LINKS;
  const unread = Store.state.notifications.filter(n => n.userId === user.id && !n.read).length;
  const sectionLabel = user.role === 'admin' ? 'Administration' : user.role === 'operator' ? 'Print Shop' : 'Student Portal';
  const open = Store.state.mobileSidebarOpen;

  return `
  ${open ? `<div onclick="Store.set({mobileSidebarOpen:false})" class="fixed inset-0 bg-black/50 z-[99] md:hidden"></div>` : ''}
  <div class="fixed left-0 top-0 w-[260px] min-h-screen bg-navy-900 text-white flex flex-col z-[100] transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0">
    <div class="px-5 py-6 border-b border-white/10">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 bg-gradient-to-br from-accent-500 to-purple-500 rounded-[10px] flex items-center justify-center flex-shrink-0"><i data-lucide="printer" class="w-[18px] h-[18px] text-white"></i></div>
        <div>
          <div class="font-display font-bold text-[15px] text-white">PrintNow</div>
          <div class="text-[11px] text-white/40">Campus</div>
        </div>
      </div>
    </div>
    <div class="px-3 py-5 flex-1">
      <div class="text-[10px] font-bold text-white/30 uppercase tracking-wider mb-2 pl-1">${sectionLabel}</div>
      ${links.map(l => `
        <button onclick="Store.navigate('${l.view}')" class="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-sm font-medium mb-0.5 transition relative ${Store.state.view === l.view ? 'bg-accent-500/20 text-accent-400' : 'text-white/60 hover:bg-white/10 hover:text-white'}">
          <i data-lucide="${l.icon}" class="w-[18px] h-[18px]"></i>${l.label}
          ${l.view === 'notifications' && unread > 0 ? `<span class="ml-auto bg-red-500 text-white text-[10px] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center">${unread}</span>` : ''}
        </button>`).join('')}
    </div>
    <div class="px-3 py-4 border-t border-white/10">
      <button onclick="Store.set({darkMode:!Store.state.darkMode})" class="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-sm font-medium mb-0.5 text-white/60 hover:bg-white/10 hover:text-white transition">
        <i data-lucide="${Store.state.darkMode ? 'sun' : 'moon'}" class="w-[18px] h-[18px]"></i>${Store.state.darkMode ? 'Light mode' : 'Dark mode'}
      </button>
      <button onclick="Store.logout()" class="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-[10px] text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-white/10 transition">
        <i data-lucide="log-out" class="w-[18px] h-[18px]"></i>Sign out
      </button>
    </div>
  </div>`;
}

function renderTopNav() {
  const user = Store.state.currentUser;
  const titles = { dashboard: 'Dashboard', upload: 'New Print Order', orders: 'My Orders', notifications: 'Notifications', settings: 'Settings', queue: 'Print Queue', allorders: 'All Orders', analytics: 'Analytics', users: 'User Management', shop: 'Shop Settings' };
  return `
  <div class="bg-white border-b border-gray-100 px-6 md:px-8 h-16 flex items-center justify-between sticky top-0 z-50">
    <div class="flex items-center gap-4">
      <button onclick="Store.set({mobileSidebarOpen:true})" class="md:hidden bg-transparent border-0 cursor-pointer text-gray-500"><i data-lucide="menu" class="w-[22px] h-[22px]"></i></button>
      <h1 class="text-lg font-bold text-navy-900">${titles[Store.state.view] || 'Dashboard'}</h1>
    </div>
    <div class="flex items-center gap-3">
      <div class="text-right hidden sm:flex flex-col">
        <span class="text-sm font-semibold text-navy-900">${user.name}</span>
        <span class="text-xs text-gray-400 capitalize">${user.role} · ${user.department || 'Print Shop'}</span>
      </div>
      <div class="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">${user.avatar}</div>
    </div>
  </div>`;
}

function renderAppShell(contentHtml) {
  return `
    ${renderSidebar()}
    <div class="md:ml-[260px] min-h-screen bg-slate-50">
      ${renderTopNav()}
      ${contentHtml}
    </div>`;
}
