// ===== RENDER: STUDENT VIEWS =====

function renderStudentDashboard() {
  const user = Store.state.currentUser;
  const myOrders = Store.state.orders.filter(o => o.userId === user.id);
  const active = myOrders.filter(o => ['pending', 'printing', 'ready'].includes(o.status));
  const collected = myOrders.filter(o => o.status === 'collected').length;
  const totalSpent = myOrders.reduce((s, o) => s + o.price, 0);
  const ready = myOrders.filter(o => o.status === 'ready');

  const stats = [
    { label: 'Total Orders', value: myOrders.length, icon: 'clipboard-list', color: '#3b82f6', bg: '#eff6ff' },
    { label: 'Active Orders', value: active.length, icon: 'clock', color: '#f59e0b', bg: '#fffbeb' },
    { label: 'Collected', value: collected, icon: 'check-circle', color: '#10b981', bg: '#ecfdf5' },
    { label: 'Total Spent', value: `GH₵${totalSpent.toFixed(2)}`, icon: 'trending-up', color: '#8b5cf6', bg: '#f5f3ff' },
  ];

  return `
  <div class="p-6 md:p-8">
    <div class="mb-8 animate-fade-up">
      <h2 class="text-xl md:text-2xl font-extrabold text-navy-900">Good morning, ${user.name.split(' ')[0]}! 👋</h2>
      <p class="text-sm text-gray-500 mt-1">Here's what's happening with your print orders.</p>
    </div>

    <div class="mb-7 animate-fade-up" style="animation-delay:.05s">
      <button onclick="Store.navigate('upload')" class="w-full text-left bg-gradient-to-br from-blue-800 to-accent-500 rounded-[20px] p-7 flex items-center justify-between cursor-pointer overflow-hidden relative hover:opacity-95 transition">
        <div class="absolute right-[-40px] top-[-40px] w-[200px] h-[200px] bg-white/5 rounded-full"></div>
        <div>
          <div class="text-xs font-semibold text-white/70 mb-1.5 uppercase tracking-wider">Quick action</div>
          <div class="text-xl md:text-2xl font-extrabold text-white mb-1.5">Upload &amp; Print a Document</div>
          <div class="text-sm text-white/75">PDF, DOCX, PPTX · Ready in 30–60 min</div>
        </div>
        <div class="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center flex-shrink-0">
          <i data-lucide="upload" class="w-6 h-6 text-white"></i>
        </div>
      </button>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
      ${stats.map((s, i) => `
        <div class="bg-white rounded-2xl border border-gray-100 p-5 animate-fade-up" style="animation-delay:${0.1 + i * 0.05}s">
          <div class="w-10 h-10 rounded-[10px] flex items-center justify-center mb-3" style="background:${s.bg};color:${s.color}"><i data-lucide="${s.icon}" class="w-5 h-5"></i></div>
          <div class="text-2xl font-extrabold text-navy-900">${s.value}</div>
          <div class="text-[13px] text-gray-500">${s.label}</div>
        </div>`).join('')}
    </div>

    <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-fade-up" style="animation-delay:.25s">
      <div class="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <h3 class="text-base font-bold text-navy-900">Active Orders</h3>
        <button onclick="Store.navigate('orders')" class="bg-transparent border-0 text-[13px] text-accent-500 cursor-pointer font-semibold flex items-center gap-1">View all <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></button>
      </div>
      ${active.length === 0 ? `
        <div class="text-center py-12 px-6">
          <div class="text-4xl mb-3">📭</div>
          <div class="text-base font-semibold text-navy-900 mb-1.5">No active orders</div>
          <div class="text-sm text-gray-500 mb-5">Upload a document to place your first order</div>
          <button onclick="Store.navigate('upload')" class="px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white inline-flex items-center gap-2"><i data-lucide="upload" class="w-4 h-4"></i> Upload &amp; Print</button>
        </div>` : active.map(order => `
        <div class="px-6 py-4 border-b border-slate-50 last:border-0 flex items-center gap-4">
          <div class="w-11 h-11 bg-slate-100 rounded-[10px] flex items-center justify-center text-xl flex-shrink-0">${fileIcon(order.fileName)}</div>
          <div class="flex-1 min-w-0">
            <div class="text-sm font-semibold text-navy-900 truncate mb-0.5">${order.fileName}</div>
            <div class="text-xs text-gray-400">${order.pages} pages · ${order.copies} cop${order.copies > 1 ? 'ies' : 'y'} · ${order.color ? 'Color' : 'B&W'}</div>
          </div>
          <div class="text-right flex-shrink-0">
            ${statusBadge(order.status)}
            <div class="text-xs text-gray-400 mt-1">GH₵${order.price.toFixed(2)}</div>
          </div>
        </div>`).join('')}
    </div>

    ${ready.map(o => `
      <div class="mt-4 bg-emerald-100 border border-emerald-200 rounded-2xl px-5 py-4 flex items-center gap-3.5 animate-fade-up">
        <div class="w-10 h-10 bg-emerald-500 rounded-[10px] flex items-center justify-center flex-shrink-0"><i data-lucide="check-circle" class="w-5 h-5 text-white"></i></div>
        <div class="flex-1">
          <div class="text-sm font-bold text-emerald-800">🎉 ${o.id} is ready for pickup!</div>
          <div class="text-[13px] text-emerald-700">Head to the Print Shop, Level 1, University Square</div>
        </div>
        <button onclick="openQrModal('${o.id}')" class="px-4 py-2 rounded-[10px] text-[13px] font-semibold bg-emerald-500 text-white flex-shrink-0">View QR Code</button>
      </div>`).join('')}
  </div>`;
}

function renderUploadOrder() {
  const step = Store.state.uploadStep;
  const file = Store.state.uploadFile;
  const opts = Store.state.uploadOpts;
  const price = calcPrice(opts);
  const steps = ['Upload', 'Options', 'Review & Pay'];

  const stepIndicator = `
    <div class="flex items-center mb-10 overflow-x-auto pb-1">
      ${steps.map((s, i) => `
        <div class="flex items-center gap-2 flex-shrink-0">
          <div class="w-7 h-7 rounded-full flex items-center justify-center transition-all" style="background:${i < step ? '#10b981' : i === step ? '#3b82f6' : '#e2e8f0'}">
            ${i < step ? '<i data-lucide="check" class="w-3.5 h-3.5 text-white"></i>' : `<span class="text-xs font-bold" style="color:${i === step ? 'white' : '#94a3b8'}">${i + 1}</span>`}
          </div>
          <span class="text-[13px] ${i === step ? 'font-bold text-navy-900' : 'font-medium text-gray-400'}">${s}</span>
        </div>
        ${i < steps.length - 1 ? `<div class="flex-1 min-w-[20px] h-0.5 mx-3" style="background:${i < step ? '#10b981' : '#e2e8f0'}"></div>` : ''}
      `).join('')}
    </div>`;

  let body = '';
  if (step === 0) {
    body = `
    <div class="bg-white rounded-2xl border border-gray-100 p-7 max-w-[800px]">
      ${!file ? `
        <div id="dropzone" class="border-2 border-dashed border-gray-200 rounded-2xl p-10 sm:p-14 text-center cursor-pointer bg-slate-50 hover:border-accent-500 hover:bg-accent-50/30 transition" onclick="document.getElementById('file-input').click()">
          <input type="file" id="file-input" class="hidden" accept=".pdf,.docx,.pptx" onchange="handleFileSelect(this.files[0])" />
          <div class="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-accent-500"><i data-lucide="upload" class="w-7 h-7"></i></div>
          <div class="text-[17px] font-bold text-navy-900 mb-1.5">Drag &amp; drop your document</div>
          <div class="text-sm text-gray-500 mb-4">or click to browse</div>
          <div class="flex gap-2 justify-center flex-wrap">
            ${['PDF', 'DOCX', 'PPTX'].map(e => `<span class="bg-slate-100 text-gray-500 px-2.5 py-1 rounded-full text-xs font-semibold">${e}</span>`).join('')}
          </div>
          <div class="text-xs text-gray-400 mt-3">Max file size: 50 MB</div>
        </div>` : `
        <div class="flex items-center gap-4 p-5 bg-emerald-50 border-[1.5px] border-emerald-200 rounded-2xl mb-5">
          <div class="w-12 h-12 bg-emerald-100 rounded-[10px] flex items-center justify-center text-2xl flex-shrink-0">${fileIcon(file.name)}</div>
          <div class="flex-1 min-w-0">
            <div class="text-[15px] font-bold text-navy-900 truncate">${file.name}</div>
            <div class="text-[13px] text-emerald-600">${file.size} · ${file.pages} pages detected</div>
          </div>
          <div class="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0"><i data-lucide="check" class="w-3.5 h-3.5 text-white"></i></div>
          <button onclick="Store.set({uploadFile:null})" class="w-7 h-7 bg-red-200 rounded-full border-0 cursor-pointer flex items-center justify-center flex-shrink-0"><i data-lucide="x" class="w-3.5 h-3.5 text-red-600"></i></button>
        </div>
        <div class="text-center">
          <button onclick="document.getElementById('file-input').click()" class="bg-transparent border-0 text-[13px] text-gray-500 cursor-pointer underline">Upload a different file</button>
          <input type="file" id="file-input" class="hidden" accept=".pdf,.docx,.pptx" onchange="handleFileSelect(this.files[0])" />
        </div>`}
    </div>
    <div class="flex justify-end mt-5 max-w-[800px]">
      <button onclick="${file ? "Store.set({uploadStep:1})" : ''}" ${!file ? 'disabled' : ''} class="px-6 py-3 rounded-[10px] text-sm font-semibold bg-accent-500 text-white inline-flex items-center gap-2 ${!file ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent-600 transition'}">
        Continue to options <i data-lucide="chevron-right" class="w-4 h-4"></i>
      </button>
    </div>`;
  } else if (step === 1) {
    const optionGroup = (label, options, selected, key) => `
      <div class="mb-5">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">${label}</label>
        <div class="flex gap-2 flex-wrap">
          ${options.map(o => `
            <button onclick="setUploadOpt('${key}', ${typeof o.value === 'boolean' ? o.value : `'${o.value}'`})" class="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold border-2 transition" style="border-color:${selected === o.value ? '#3b82f6' : '#e2e8f0'};background:${selected === o.value ? 'rgba(59,130,246,.06)' : 'white'};color:${selected === o.value ? '#1d4ed8' : '#475569'}">${o.label}</button>
          `).join('')}
        </div>
      </div>`;

    body = `
    <div class="grid lg:grid-cols-[1fr_300px] gap-6">
      <div class="bg-white rounded-2xl border border-gray-100 p-7">
        <h3 class="text-[17px] font-bold mb-6">Print settings</h3>
        ${optionGroup('Color', [{ value: false, label: '⚫ Black & White' }, { value: true, label: '🎨 Color' }], opts.color, 'color')}
        ${optionGroup('Sides', [{ value: false, label: 'Single-sided' }, { value: true, label: 'Double-sided' }], opts.doubleSided, 'doubleSided')}
        ${optionGroup('Paper size', [{ value: 'A4', label: 'A4' }, { value: 'A3', label: 'A3 +GH₵0.05/pg' }, { value: 'Letter', label: 'Letter' }, { value: 'Legal', label: 'Legal' }], opts.paperSize, 'paperSize')}
        ${optionGroup('Binding', [{ value: 'none', label: 'No binding' }, { value: 'staple', label: '📎 Staple (+GH₵0.50)' }, { value: 'spiral', label: '🌀 Spiral (+GH₵2.00)' }, { value: 'perfect', label: '📕 Perfect (+GH₵3.50)' }], opts.binding, 'binding')}
        <div class="mb-5">
          <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Number of copies</label>
          <div class="flex items-center gap-3">
            <button onclick="setUploadOpt('copies', Math.max(1, ${opts.copies} - 1))" class="w-9 h-9 rounded-lg border-[1.5px] border-gray-200 bg-white cursor-pointer text-lg flex items-center justify-center text-gray-600">−</button>
            <span class="text-xl font-bold min-w-[32px] text-center">${opts.copies}</span>
            <button onclick="setUploadOpt('copies', Math.min(50, ${opts.copies} + 1))" class="w-9 h-9 rounded-lg border-[1.5px] border-gray-200 bg-white cursor-pointer text-lg flex items-center justify-center text-gray-600">+</button>
          </div>
        </div>
        <div>
          <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Special instructions (optional)</label>
          <textarea id="upload-notes" rows="3" placeholder="Any special requests for the print shop..." oninput="setUploadOpt('notes', this.value)" class="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm resize-y focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition">${opts.notes}</textarea>
        </div>
      </div>
      <div>
        <div class="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
          <h3 class="text-[15px] font-bold mb-4.5 text-navy-900">Order summary</h3>
          <div class="p-3 bg-slate-50 rounded-[10px] mb-4 text-[13px]">
            <div class="font-semibold text-navy-900 mb-1">${Store.state.uploadFile?.name || ''}</div>
            <div class="text-gray-500">${Store.state.uploadFile?.pages || 0} pages · ${Store.state.uploadFile?.size || ''}</div>
          </div>
          ${[
      ['Print type', opts.color ? 'Color' : 'Black & White'],
      ['Sides', opts.doubleSided ? 'Double-sided' : 'Single-sided'],
      ['Paper', opts.paperSize],
      ['Copies', `× ${opts.copies}`],
      ['Binding', opts.binding === 'none' ? 'None' : opts.binding.charAt(0).toUpperCase() + opts.binding.slice(1)],
    ].map(([k, v]) => `
            <div class="flex justify-between py-1.5 text-[13px] border-b border-slate-50"><span class="text-gray-500">${k}</span><span class="font-semibold text-navy-900">${v}</span></div>`).join('')}
          <div class="flex justify-between pt-4 text-lg"><span class="font-bold">Total</span><span class="font-extrabold text-accent-500">GH₵${price.toFixed(2)}</span></div>
          <div class="text-[11px] text-gray-400 text-center mt-2">Ready in approx. 30–60 min</div>
        </div>
      </div>
    </div>
    <div class="flex justify-between mt-5">
      <button onclick="Store.set({uploadStep:0})" class="px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-slate-100 border border-gray-200 text-navy-900 inline-flex items-center gap-2 hover:bg-slate-200 transition"><i data-lucide="chevron-left" class="w-4 h-4"></i> Back</button>
      <button onclick="Store.set({uploadStep:2})" class="px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white inline-flex items-center gap-2 hover:bg-accent-600 transition">Review order <i data-lucide="chevron-right" class="w-4 h-4"></i></button>
    </div>`;
  } else if (step === 2) {
    body = `
    <div class="bg-white rounded-2xl border border-gray-100 p-7 max-w-[560px]">
      <h3 class="text-[17px] font-bold mb-6">Confirm your order</h3>
      <div class="bg-slate-50 rounded-[14px] p-5 mb-6">
        <div class="flex gap-3.5 mb-4">
          <div class="text-3xl">${fileIcon(file.name)}</div>
          <div><div class="text-[15px] font-bold text-navy-900">${file.name}</div><div class="text-[13px] text-gray-500">${file.pages} pages · ${file.size}</div></div>
        </div>
        ${[
      ['Color mode', opts.color ? '🎨 Color' : '⚫ Black & White'],
      ['Print sides', opts.doubleSided ? 'Double-sided' : 'Single-sided'],
      ['Paper size', opts.paperSize],
      ['Number of copies', opts.copies],
      ['Binding', opts.binding === 'none' ? 'None' : opts.binding],
      ['Pickup location', 'Main Print Shop, Level 1, Univ. Square'],
      ['Estimated ready', 'In 30–60 minutes after order'],
    ].map(([k, v]) => `<div class="flex justify-between py-2 text-sm border-b border-gray-200"><span class="text-gray-500">${k}</span><span class="font-semibold text-navy-900">${v}</span></div>`).join('')}
        <div class="flex justify-between pt-4 text-xl font-extrabold"><span>Total</span><span class="text-accent-500">GH₵${price.toFixed(2)}</span></div>
      </div>
      <div class="mb-6">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Payment method</label>
        <div class="flex flex-col gap-2.5">
          ${[{ id: 'momo', label: 'Mobile Money (MTN / Vodafone / AirtelTigo)', icon: '📱' }, { id: 'card', label: 'Debit / Credit Card', icon: '💳' }, { id: 'wallet', label: 'Campus Wallet Balance', icon: '🎓' }].map((m, i) => `
            <label class="flex items-center gap-3 px-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] cursor-pointer text-sm font-medium hover:border-accent-300 transition">
              <input type="radio" name="payment" ${i === 0 ? 'checked' : ''} class="accent-accent-500" /><span>${m.icon}</span><span>${m.label}</span>
            </label>`).join('')}
        </div>
      </div>
      <div class="flex gap-3">
        <button onclick="Store.set({uploadStep:1})" class="flex-1 justify-center py-3.5 rounded-[10px] text-sm font-semibold bg-slate-100 border border-gray-200 text-navy-900 inline-flex items-center gap-2 hover:bg-slate-200 transition"><i data-lucide="chevron-left" class="w-4 h-4"></i> Back</button>
        <button onclick="placeOrder()" id="place-order-btn" class="flex-[2] justify-center py-3.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white inline-flex items-center gap-2 hover:bg-accent-600 transition"><i data-lucide="credit-card" class="w-4 h-4"></i> Pay GH₵${price.toFixed(2)} &amp; Place Order</button>
      </div>
    </div>`;
  }

  return `<div class="p-6 md:p-8 max-w-[900px] mx-auto">${stepIndicator}${body}</div>`;
}

function renderOrderHistory() {
  const user = Store.state.currentUser;
  const myOrders = Store.state.orders.filter(o => o.userId === user.id);
  const search = Store.state.ordersSearch.toLowerCase();
  const filter = Store.state.ordersFilter;
  const filtered = myOrders.filter(o => {
    const matchSearch = o.fileName.toLowerCase().includes(search) || o.id.toLowerCase().includes(search);
    const matchFilter = filter === 'all' || o.status === filter;
    return matchSearch && matchFilter;
  });

  return `
  <div class="p-6 md:p-8">
    <div class="flex gap-3 mb-6 flex-wrap">
      <div class="relative flex-1 min-w-[200px]">
        <i data-lucide="search" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
        <input id="orders-search-input" placeholder="Search orders..." value="${Store.state.ordersSearch}" oninput="Store.set({ordersSearch:this.value})" class="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 transition" />
      </div>
      <div class="flex gap-2 flex-wrap">
        ${['all', 'pending', 'printing', 'ready', 'collected'].map(f => `
          <button onclick="Store.set({ordersFilter:'${f}'})" class="px-3.5 py-2 rounded-lg text-xs font-semibold capitalize transition" style="border:1.5px solid ${filter === f ? '#3b82f6' : '#e2e8f0'};background:${filter === f ? 'rgba(59,130,246,.06)' : 'white'};color:${filter === f ? '#1d4ed8' : '#475569'}">${f}</button>`).join('')}
      </div>
    </div>

    ${filtered.length === 0 ? `
      <div class="text-center py-16">
        <div class="text-5xl mb-4">📭</div>
        <div class="text-base font-semibold text-navy-900 mb-1.5">No orders found</div>
        <div class="text-sm text-gray-500">Try adjusting your search or filter</div>
      </div>` : `
      <div class="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead><tr><th>Order ID</th><th>Document</th><th>Details</th><th>Status</th><th>Price</th><th>Date</th><th>Action</th></tr></thead>
            <tbody>
              ${filtered.map(order => `
                <tr>
                  <td><span class="font-mono text-xs bg-slate-100 px-2 py-1 rounded-md font-semibold">${order.id}</span></td>
                  <td>
                    <div class="flex items-center gap-2.5">
                      <span class="text-xl">${fileIcon(order.fileName)}</span>
                      <div><div class="text-[13px] font-semibold text-navy-900 max-w-[180px] truncate">${order.fileName}</div><div class="text-[11px] text-gray-400">${order.fileSize}</div></div>
                    </div>
                  </td>
                  <td><div class="text-xs text-gray-500 leading-relaxed">
                    <div>${order.pages} pages · ${order.copies} cop${order.copies > 1 ? 'ies' : 'y'}</div>
                    <div>${order.color ? 'Color' : 'B&W'} · ${order.doubleSided ? 'Double' : 'Single'}-sided</div>
                  </div></td>
                  <td>${statusBadge(order.status)}</td>
                  <td><span class="text-sm font-bold text-navy-900">GH₵${order.price.toFixed(2)}</span></td>
                  <td><span class="text-xs text-gray-500">${fmtDate(order.createdAt)}</span></td>
                  <td>${['ready', 'printing', 'pending'].includes(order.status) ? `
                    <button onclick="openQrModal('${order.id}')" class="border-[1.5px] border-gray-200 rounded-lg px-3 py-1.5 cursor-pointer text-xs font-semibold text-accent-500 inline-flex items-center gap-1.5 hover:bg-slate-50 transition"><i data-lucide="qr-code" class="w-3.5 h-3.5"></i> QR Code</button>` : ''}
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`}
  </div>
  ${Store.state.qrModalOrder ? renderQrModal() : ''}`;
}

function renderQrModal() {
  const order = Store.state.qrModalOrder;
  return `
  <div onclick="closeQrModal(event)" class="fixed inset-0 bg-black/50 z-[1000] flex items-center justify-center p-6 animate-fade-up" style="animation-duration:.2s">
    <div onclick="event.stopPropagation()" class="bg-white rounded-3xl p-9 max-w-[380px] w-full text-center">
      <div class="flex justify-between items-center mb-6">
        <h3 class="text-lg font-extrabold text-navy-900">Pickup QR Code</h3>
        <button onclick="closeQrModal(event)" class="bg-slate-100 border-0 rounded-lg w-8 h-8 cursor-pointer flex items-center justify-center"><i data-lucide="x" class="w-4 h-4"></i></button>
      </div>
      <div class="bg-slate-50 rounded-2xl p-6 mb-5 flex items-center justify-center">
        <canvas id="qr-canvas"></canvas>
      </div>
      <div class="font-mono text-lg font-extrabold text-navy-900 mb-1.5">${order.id}</div>
      <div class="text-[13px] text-gray-500 mb-2">${order.fileName}</div>
      ${statusBadge(order.status)}
      <div class="rounded-[10px] px-4 py-3 mt-5 text-[13px] font-medium" style="background:${order.status === 'ready' ? '#d1fae5' : '#fef3c7'};color:${order.status === 'ready' ? '#065f46' : '#92400e'}">
        ${order.status === 'ready' ? '✅ Your order is ready! Show this QR at the counter.' : "⏳ Your order is being processed. We'll notify you when it's ready."}
      </div>
    </div>
  </div>`;
}

function renderNotifications() {
  const user = Store.state.currentUser;
  const notifs = Store.state.notifications.filter(n => n.userId === user.id);
  const unread = notifs.filter(n => !n.read).length;
  const typeConfig = {
    ready: { icon: 'check-circle', color: '#10b981', bg: '#d1fae5' },
    printing: { icon: 'printer', color: '#3b82f6', bg: '#dbeafe' },
    received: { icon: 'clock', color: '#f59e0b', bg: '#fef3c7' },
    collected: { icon: 'package', color: '#8b5cf6', bg: '#ede9fe' },
  };

  return `
  <div class="p-6 md:p-8 max-w-[680px]">
    <div class="flex items-center justify-between mb-6">
      <div class="text-sm text-gray-500">${unread} unread notification${unread !== 1 ? 's' : ''}</div>
      ${unread > 0 ? `<button onclick="Store.markAllRead()" class="bg-transparent border-0 text-[13px] text-accent-500 cursor-pointer font-semibold flex items-center gap-1.5"><i data-lucide="check" class="w-3.5 h-3.5"></i> Mark all as read</button>` : ''}
    </div>
    ${notifs.length === 0 ? `
      <div class="text-center py-16">
        <div class="text-5xl mb-4">🔔</div>
        <div class="text-base font-semibold text-navy-900 mb-1.5">No notifications yet</div>
        <div class="text-sm text-gray-500">We'll notify you when your orders are ready</div>
      </div>` : `
      <div class="flex flex-col gap-2.5">
        ${notifs.map(n => {
    const cfg = typeConfig[n.type] || typeConfig.received;
    return `
          <div class="rounded-[14px] px-5 py-4 flex items-start gap-3.5" style="background:${n.read ? 'white' : 'rgba(59,130,246,.03)'};border:1.5px solid ${n.read ? '#f1f5f9' : 'rgba(59,130,246,.15)'}">
            <div class="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0" style="background:${cfg.bg};color:${cfg.color}"><i data-lucide="${cfg.icon}" class="w-[18px] h-[18px]"></i></div>
            <div class="flex-1">
              <div class="text-sm mb-0.5" style="font-weight:${n.read ? 500 : 700};color:#0f172a">${n.message}</div>
              <div class="text-xs text-gray-400">${n.time}</div>
            </div>
            ${!n.read ? `<div class="w-2 h-2 rounded-full bg-accent-500 flex-shrink-0 mt-1"></div>` : ''}
          </div>`;
  }).join('')}
      </div>`}
  </div>`;
}

function renderSettings() {
  const user = Store.state.currentUser;
  return `
  <div class="p-6 md:p-8 max-w-[600px]">
    <div class="bg-white rounded-2xl border border-gray-100 p-7">
      <h3 class="text-[17px] font-bold mb-6">Account settings</h3>
      <div class="flex items-center gap-4 mb-7 pb-7 border-b border-gray-100">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white">${user.avatar}</div>
        <div><div class="text-base font-bold text-navy-900">${user.name}</div><div class="text-sm text-gray-500">${user.email}</div></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4 mb-2">
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Full name</label><input value="${user.name}" class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm" /></div>
        <div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Email</label><input value="${user.email}" disabled class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm bg-slate-50 text-gray-400" /></div>
        ${user.studentId ? `<div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Student ID</label><input value="${user.studentId}" disabled class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm bg-slate-50 text-gray-400" /></div>` : ''}
        ${user.department ? `<div><label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Department</label><input value="${user.department}" disabled class="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-[10px] text-sm bg-slate-50 text-gray-400" /></div>` : ''}
      </div>
      <button onclick="toast('Settings saved','success')" class="mt-5 px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600 transition">Save changes</button>
    </div>
  </div>`;
}
