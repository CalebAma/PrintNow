// ===== RENDER: OPERATOR VIEWS =====

const STATUS_FLOW = { pending: 'printing', printing: 'ready', ready: 'collected' };
const NEXT_LABEL = { pending: 'Start Printing', printing: 'Mark Ready', ready: 'Mark Collected' };

function renderOperatorDashboard() {
  const orders = Store.state.orders;
  const search = Store.state.ordersSearch.toLowerCase();
  const filter = Store.state.ordersFilter === 'all' ? 'all' : 'active';
  const activeOrders = filter === 'active'
    ? orders.filter(o => ['pending', 'printing', 'ready'].includes(o.status))
    : orders;
  const filtered = activeOrders.filter(o =>
    o.id.toLowerCase().includes(search) ||
    o.studentName.toLowerCase().includes(search) ||
    o.fileName.toLowerCase().includes(search)
  );

  const stats = [
    { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, icon: 'clock', color: '#f59e0b', bg: '#fffbeb' },
    { label: 'Printing', value: orders.filter(o => o.status === 'printing').length, icon: 'printer', color: '#3b82f6', bg: '#eff6ff' },
    { label: 'Ready', value: orders.filter(o => o.status === 'ready').length, icon: 'check-circle', color: '#10b981', bg: '#ecfdf5' },
    { label: 'Today total', value: orders.length, icon: 'package', color: '#8b5cf6', bg: '#f5f3ff' },
  ];

  return `
  <div class="p-6 md:p-8">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      ${stats.map((s, i) => `
        <div class="bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up" style="animation-delay:${i * 0.05}s">
          <div class="w-10 h-10 rounded-[10px] flex items-center justify-center mb-3" style="background:${s.bg};color:${s.color}"><i data-lucide="${s.icon}" class="w-5 h-5"></i></div>
          <div class="text-[28px] font-extrabold text-navy-900">${s.value}</div>
          <div class="text-[13px] text-gray-500">${s.label}</div>
        </div>`).join('')}
    </div>

    <div class="flex gap-3 mb-5 flex-wrap">
      <div class="relative flex-1 min-w-[200px]">
        <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
        <input placeholder="Search by order ID, student, or file..." value="${Store.state.ordersSearch}" oninput="Store.set({ordersSearch:this.value})" class="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 transition" />
      </div>
      <div class="flex gap-2">
        <button onclick="Store.set({ordersFilter:'active'})" class="px-4 py-2 rounded-lg text-[13px] font-semibold transition" style="border:1.5px solid ${filter === 'active' ? '#3b82f6' : '#e2e8f0'};background:${filter === 'active' ? 'rgba(59,130,246,.06)' : 'white'};color:${filter === 'active' ? '#1d4ed8' : '#475569'}">Active queue</button>
        <button onclick="Store.set({ordersFilter:'all'})" class="px-4 py-2 rounded-lg text-[13px] font-semibold transition" style="border:1.5px solid ${filter === 'all' ? '#3b82f6' : '#e2e8f0'};background:${filter === 'all' ? 'rgba(59,130,246,.06)' : 'white'};color:${filter === 'all' ? '#1d4ed8' : '#475569'}">All orders</button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
        <span class="text-sm font-bold text-navy-900">${filtered.length} order${filtered.length !== 1 ? 's' : ''}</span>
        <button onclick="toast('Queue refreshed','success')" class="bg-transparent border-0 cursor-pointer text-gray-500 flex items-center gap-1.5 text-[13px]"><i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Refresh</button>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead><tr><th>Order</th><th>Student</th><th>Document</th><th>Specs</th><th>Status</th><th>Est. Ready</th><th>Price</th><th>Actions</th></tr></thead>
          <tbody>
            ${filtered.map(order => `
              <tr>
                <td><span class="font-mono text-xs bg-slate-100 px-2 py-1 rounded-md font-semibold">${order.id}</span></td>
                <td><div class="flex items-center gap-2">
                  <div class="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0">${order.studentName.slice(0, 2).toUpperCase()}</div>
                  <span class="text-[13px] font-semibold">${order.studentName}</span>
                </div></td>
                <td>
                  <div class="text-[13px] font-medium max-w-[160px] truncate">${order.fileName}</div>
                  <div class="text-[11px] text-gray-400">${order.fileSize}</div>
                </td>
                <td><div class="text-xs text-gray-500 leading-relaxed">
                  <div>${order.pages}pg · ×${order.copies} · ${order.color ? 'Color' : 'B&W'}</div>
                  <div>${order.doubleSided ? 'Double' : 'Single'}-sided · ${order.paperSize}</div>
                  ${order.binding !== 'none' ? `<div class="text-purple-500 font-semibold">${order.binding} binding</div>` : ''}
                </div></td>
                <td>${statusBadge(order.status)}</td>
                <td><span class="text-xs text-gray-500">${new Date(order.estimatedReady).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</span></td>
                <td><span class="text-sm font-bold">GH₵${order.price.toFixed(2)}</span></td>
                <td>${STATUS_FLOW[order.status] ? `<button onclick="advanceOrder('${order.id}')" class="px-3 py-1.5 rounded-[8px] text-xs font-semibold bg-accent-500 text-white hover:bg-accent-600 transition">${NEXT_LABEL[order.status]}</button>` : ''}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
      ${filtered.length === 0 ? `
        <div class="text-center py-12">
          <div class="text-4xl mb-3">✅</div>
          <div class="text-base font-semibold text-navy-900">All clear!</div>
          <div class="text-sm text-gray-500">No orders in the queue right now</div>
        </div>` : ''}
    </div>
  </div>`;
}

function advanceOrder(orderId) {
  const order = Store.state.orders.find(o => o.id === orderId);
  const next = STATUS_FLOW[order.status];
  if (!next) return;
  Store.updateOrderStatus(orderId, next);
  toast(`Order ${orderId} → ${next}`, 'success');
}
