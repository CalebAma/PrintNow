// ===== RENDER: ADMIN VIEWS (with lightweight SVG charts) =====

function svgBarChart(data, key, color, height = 220) {
  const max = Math.max(...data.map(d => d[key])) * 1.15;
  const w = 100 / data.length;
  return `
  <svg viewBox="0 0 600 ${height}" class="w-full" style="height:${height}px">
    ${data.map((d, i) => {
    const barH = (d[key] / max) * (height - 40);
    const x = i * (600 / data.length) + (600 / data.length) * 0.2;
    const barW = (600 / data.length) * 0.6;
    const y = (height - 30) - barH;
    return `
        <rect x="${x}" y="${y}" width="${barW}" height="${barH}" rx="6" fill="${color}">
          <title>${d.month}: ${d[key]}</title>
        </rect>
        <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#94a3b8">${d.month}</text>
      `;
  }).join('')}
  </svg>`;
}

function svgLineChart(data, key, color, height = 200) {
  const max = Math.max(...data.map(d => d[key])) * 1.15;
  const min = 0;
  const stepX = 600 / (data.length - 1);
  const points = data.map((d, i) => {
    const x = i * stepX;
    const y = (height - 30) - ((d[key] - min) / (max - min)) * (height - 50);
    return `${x},${y}`;
  });
  return `
  <svg viewBox="0 0 600 ${height}" class="w-full" style="height:${height}px">
    <polyline points="${points.join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    ${data.map((d, i) => {
    const [x, y] = points[i].split(',');
    return `<circle cx="${x}" cy="${y}" r="4" fill="${color}"><title>${d.month}: ${d[key]}</title></circle>
              <text x="${x}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#94a3b8">${d.month}</text>`;
  }).join('')}
  </svg>`;
}

function svgDonutChart(data, size = 180) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let cumPercent = 0;
  const radius = size / 2 - 10;
  const cx = size / 2, cy = size / 2;
  const segments = data.map(d => {
    const startAngle = cumPercent / total * 2 * Math.PI;
    cumPercent += d.value;
    const endAngle = cumPercent / total * 2 * Math.PI;
    const x1 = cx + radius * Math.sin(startAngle), y1 = cy - radius * Math.cos(startAngle);
    const x2 = cx + radius * Math.sin(endAngle), y2 = cy - radius * Math.cos(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    return `<path d="M${cx},${cy} L${x1},${y1} A${radius},${radius} 0 ${largeArc} 1 ${x2},${y2} Z" fill="${d.color}"><title>${d.name}: ${d.value}%</title></path>`;
  }).join('');
  return `
  <svg viewBox="0 0 ${size} ${size}" style="width:${size}px;height:${size}px" class="mx-auto">
    ${segments}
    <circle cx="${cx}" cy="${cy}" r="${radius * 0.55}" fill="white" />
  </svg>`;
}

const PIE_DATA = [
  { name: 'B&W Single', value: 45, color: '#3b82f6' },
  { name: 'B&W Double', value: 25, color: '#60a5fa' },
  { name: 'Color Single', value: 20, color: '#8b5cf6' },
  { name: 'Color Double', value: 10, color: '#a78bfa' },
];

function renderAdminAnalytics() {
  const totalRevenue = REVENUE_DATA.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = REVENUE_DATA.reduce((s, d) => s + d.orders, 0);
  const students = USERS.filter(u => u.role === 'student');

  const stats = [
    { label: 'Total Revenue', value: `GH₵${totalRevenue.toLocaleString()}`, sub: '+18%', icon: 'dollar-sign', color: '#10b981', bg: '#ecfdf5' },
    { label: 'Total Orders', value: totalOrders, sub: '+12%', icon: 'file-text', color: '#3b82f6', bg: '#eff6ff' },
    { label: 'Active Students', value: students.length, sub: `${students.length} reg.`, icon: 'users', color: '#8b5cf6', bg: '#f5f3ff' },
    { label: 'Avg Order Value', value: `GH₵${(totalRevenue / totalOrders).toFixed(2)}`, sub: 'Per txn', icon: 'trending-up', color: '#f59e0b', bg: '#fffbeb' },
  ];

  return `
  <div class="p-6 md:p-8">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      ${stats.map((s, i) => `
        <div class="bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up" style="animation-delay:${i * 0.06}s">
          <div class="flex items-start justify-between mb-4">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center" style="background:${s.bg};color:${s.color}"><i data-lucide="${s.icon}" class="w-5 h-5"></i></div>
            <span class="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">${s.sub}</span>
          </div>
          <div class="text-[26px] font-extrabold text-navy-900">${s.value}</div>
          <div class="text-[13px] text-gray-500">${s.label}</div>
        </div>`).join('')}
    </div>

    <div class="grid lg:grid-cols-[2fr_1fr] gap-6 mb-6">
      <div class="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 class="text-base font-bold mb-6">Revenue (Last 6 months)</h3>
        ${svgBarChart(REVENUE_DATA, 'revenue', '#3b82f6')}
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 class="text-base font-bold mb-6">Print type breakdown</h3>
        ${svgDonutChart(PIE_DATA)}
        <div class="flex flex-col gap-2 mt-5">
          ${PIE_DATA.map(d => `
            <div class="flex items-center gap-2 text-xs">
              <div class="w-2.5 h-2.5 rounded-full flex-shrink-0" style="background:${d.color}"></div>
              <span class="text-gray-500 flex-1">${d.name}</span>
              <span class="font-bold text-navy-900">${d.value}%</span>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 p-6">
      <h3 class="text-base font-bold mb-6">Order volume trend</h3>
      ${svgLineChart(REVENUE_DATA, 'orders', '#8b5cf6')}
    </div>
  </div>`;
}

function renderAdminUsers() {
  const students = USERS.filter(u => u.role === 'student');
  const search = (Store.state.ordersSearch || '').toLowerCase();
  const filtered = students.filter(u => u.name.toLowerCase().includes(search) || u.email.toLowerCase().includes(search));
  const orders = Store.state.orders;

  return `
  <div class="p-6 md:p-8">
    <div class="relative mb-5 max-w-[400px]">
      <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
      <input placeholder="Search users..." value="${Store.state.ordersSearch}" oninput="Store.set({ordersSearch:this.value})" class="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 transition" />
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead><tr><th>Student</th><th>Student ID</th><th>Department</th><th>Orders</th><th>Total Spent</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>
            ${filtered.map(u => {
    const userOrders = orders.filter(o => o.userId === u.id);
    const spent = userOrders.reduce((s, o) => s + o.price, 0);
    return `
              <tr>
                <td><div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-full bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0">${u.avatar}</div>
                  <div><div class="text-sm font-semibold text-navy-900">${u.name}</div><div class="text-xs text-gray-400">${u.email}</div></div>
                </div></td>
                <td><span class="font-mono text-xs">${u.studentId || '—'}</span></td>
                <td><span class="text-[13px]">${u.department}</span></td>
                <td><span class="text-sm font-bold">${userOrders.length}</span></td>
                <td><span class="text-sm font-bold text-emerald-600">GH₵${spent.toFixed(2)}</span></td>
                <td><span class="text-xs text-gray-500">${u.joinDate}</span></td>
                <td><div class="flex gap-1.5">
                  <button onclick="toast('Viewing ${u.name}','success')" class="border border-gray-200 rounded-md px-2.5 py-1 cursor-pointer text-xs text-gray-500 hover:bg-slate-50 transition">View</button>
                  <button onclick="toast('${u.name} suspended','error')" class="border border-red-200 rounded-md px-2.5 py-1 cursor-pointer text-xs text-red-500 hover:bg-red-50 transition">Suspend</button>
                </div></td>
              </tr>`;
  }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderAllOrders() {
  const orders = Store.state.orders;
  return `
  <div class="p-6 md:p-8">
    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead><tr><th>Order</th><th>Student</th><th>Document</th><th>Status</th><th>Price</th><th>Date</th></tr></thead>
          <tbody>
            ${orders.map(o => `
              <tr>
                <td><span class="font-mono text-xs bg-slate-100 px-2 py-1 rounded-md font-semibold">${o.id}</span></td>
                <td><span class="text-[13px] font-semibold">${o.studentName}</span></td>
                <td><span class="text-[13px]">${o.fileName}</span></td>
                <td>${statusBadge(o.status)}</td>
                <td><span class="font-bold">GH₵${o.price.toFixed(2)}</span></td>
                <td><span class="text-xs text-gray-500">${new Date(o.createdAt).toLocaleDateString('en-GB')}</span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderShopSettings() {
  return `
  <div class="p-6 md:p-8 max-w-[700px]">
    <div class="bg-white rounded-2xl border border-gray-100 p-7 mb-5">
      <h3 class="text-[17px] font-bold mb-5">Print shop details</h3>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Shop name</label><input value="Main Print Shop" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Location</label><input value="Level 1, University Square" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Opening time</label><input type="time" value="07:00" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Closing time</label><input type="time" value="20:00" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>
      </div>
      <button onclick="toast('Shop settings updated','success')" class="mt-5 px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600 transition">Save changes</button>
    </div>
    <div class="bg-white rounded-2xl border border-gray-100 p-7">
      <h3 class="text-[17px] font-bold mb-5">Pricing configuration</h3>
      <div class="grid sm:grid-cols-2 gap-4">
        ${[['B&W Single (GH₵/pg)', PRICING.bw_single], ['B&W Double (GH₵/pg)', PRICING.bw_double], ['Color Single (GH₵/pg)', PRICING.color_single], ['Color Double (GH₵/pg)', PRICING.color_double]].map(([label, val]) => `
          <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">${label}</label><input type="number" step="0.01" value="${val}" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>`).join('')}
      </div>
      <button onclick="toast('Pricing updated','success')" class="mt-5 px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600 transition">Update pricing</button>
    </div>
  </div>`;
}
