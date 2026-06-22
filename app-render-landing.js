// ===== RENDER: LANDING PAGE =====

function renderNavbar() {
  return `
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-[1000] px-[5%] h-[70px] flex items-center justify-between transition-all duration-300">
    <div class="flex items-center gap-2.5">
      <div class="w-9 h-9 bg-gradient-to-br from-accent-500 to-purple-500 rounded-[10px] flex items-center justify-center">
        <i data-lucide="printer" class="w-[18px] h-[18px] text-white"></i>
      </div>
      <span class="font-display font-bold text-lg text-white">PrintNow</span>
      <span class="text-[11px] font-semibold text-accent-400 bg-accent-500/20 px-2 py-0.5 rounded-full ml-1">Campus</span>
    </div>
    <div class="flex gap-3">
      <button onclick="Store.set({route:'login'})" class="px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-white/10 border border-white/15 text-white hover:bg-white/20 transition scale-tap">Sign In</button>
      <button onclick="Store.set({route:'register'})" class="px-5 py-2.5 rounded-[10px] text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/40 transition scale-tap">Get Started</button>
    </div>
  </nav>`;
}

function renderHero() {
  return `
  <section class="hero-bg min-h-screen flex items-center px-[5%] pt-24 pb-16">
    <div class="max-w-[1200px] mx-auto w-full grid lg:grid-cols-2 gap-14 items-center">
      <div class="animate-fade-up">
        <div class="inline-flex items-center gap-2 bg-accent-500/15 border border-accent-500/30 rounded-full px-3.5 py-1.5 mb-6">
          <div class="w-1.5 h-1.5 rounded-full bg-accent-500 animate-pulse-dot"></div>
          <span class="text-[13px] text-accent-300 font-medium">Live printing queue · 3 active printers</span>
        </div>
        <h1 class="text-[clamp(36px,5vw,62px)] font-extrabold text-white leading-[1.1] mb-5">
          Skip the queue.<br/><span class="gradient-text">Print smarter.</span>
        </h1>
        <p class="text-lg text-white/65 leading-relaxed mb-9 max-w-[480px]">
          Upload your documents online, choose your print settings, pay securely, and collect when it's ready. No waiting in line ever again.
        </p>
        <div class="flex gap-3.5 flex-wrap">
          <button onclick="Store.set({route:'register'})" class="px-7 py-3.5 rounded-[10px] text-[15px] font-semibold bg-accent-500 text-white hover:bg-accent-600 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent-500/40 transition scale-tap inline-flex items-center gap-2">
            <i data-lucide="upload" class="w-[18px] h-[18px]"></i> Upload &amp; Print
          </button>
          <button onclick="document.getElementById('how-it-works').scrollIntoView({behavior:'smooth'})" class="px-7 py-3.5 rounded-[10px] text-[15px] font-semibold bg-white/10 border border-white/15 text-white hover:bg-white/20 transition scale-tap inline-flex items-center gap-2">
            See how it works <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </div>
        <div class="flex gap-7 mt-11">
          <div><div class="text-[22px] font-extrabold text-white">2,400+</div><div class="text-xs text-white/50 mt-0.5">Documents printed</div></div>
          <div><div class="text-[22px] font-extrabold text-white">98%</div><div class="text-xs text-white/50 mt-0.5">On-time pickup</div></div>
          <div><div class="text-[22px] font-extrabold text-white">&lt; 3 min</div><div class="text-xs text-white/50 mt-0.5">Average order time</div></div>
        </div>
      </div>

      <div class="relative animate-fade-up" style="animation-delay:.15s">
        <div class="bg-white/[0.04] border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          <div class="flex items-center gap-2.5 mb-5">
            <div class="w-10 h-10 bg-accent-500/20 rounded-[10px] flex items-center justify-center">
              <i data-lucide="upload" class="w-5 h-5 text-accent-400"></i>
            </div>
            <div>
              <div class="text-sm font-semibold text-white">New Print Order</div>
              <div class="text-xs text-white/40">Just uploaded</div>
            </div>
          </div>
          <div class="bg-white/[0.06] rounded-xl px-4 py-3 mb-3 border border-white/[0.08]">
            <div class="flex justify-between mb-2">
              <span class="text-[13px] text-white/70">📄 Final_Year_Project.pdf</span>
              <span class="text-xs text-accent-400">2.4 MB</span>
            </div>
            <div class="h-1 bg-white/10 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-accent-500 to-purple-500 rounded-full" style="width:85%"></div>
            </div>
          </div>
          ${[['Color', 'Black & White'], ['Pages', '48 pages'], ['Copies', '2 copies'], ['Binding', 'Spiral bind']].map(([k, v]) => `
            <div class="flex justify-between py-2 border-b border-white/[0.06] text-[13px]">
              <span class="text-white/50">${k}</span><span class="text-white font-medium">${v}</span>
            </div>`).join('')}
          <div class="flex justify-between pt-3.5 text-[15px]">
            <span class="text-white/70 font-semibold">Total</span><span class="text-white font-extrabold">GH₵ 8.40</span>
          </div>
          <button class="w-full mt-4 py-3 rounded-[10px] text-sm font-semibold bg-accent-500 text-white hover:bg-accent-600 transition">Place Order</button>
        </div>
        <div class="absolute -bottom-5 -right-5 bg-white rounded-xl px-4 py-3 shadow-2xl flex items-center gap-2.5 min-w-[220px] animate-fade-up" style="animation-delay:1s">
          <div class="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center">
            <i data-lucide="check-circle" class="w-[18px] h-[18px] text-emerald-600"></i>
          </div>
          <div>
            <div class="text-[13px] font-semibold text-navy-900">Order ready!</div>
            <div class="text-[11px] text-gray-500">ORD-2024-001 · Collect now</div>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderFeatures() {
  const features = [
    { icon: 'upload', title: 'Drag & Drop Upload', desc: 'Upload PDF, DOCX, or PPTX files instantly. Our system auto-detects page count and format.', color: '#3b82f6', bg: '#eff6ff' },
    { icon: 'zap', title: 'Instant Price Quote', desc: 'See your total cost update in real-time as you adjust settings. No hidden fees.', color: '#8b5cf6', bg: '#f5f3ff' },
    { icon: 'smartphone', title: 'QR Code Pickup', desc: 'Scan your unique QR code at the counter. No paperwork, no queuing, just collect and go.', color: '#10b981', bg: '#ecfdf5' },
    { icon: 'bell', title: 'Live Notifications', desc: "Get notified the moment your prints are ready. Track status from pending to collected.", color: '#f59e0b', bg: '#fffbeb' },
    { icon: 'shield', title: 'Secure Documents', desc: 'End-to-end encryption. Files auto-deleted 7 days after collection.', color: '#ef4444', bg: '#fef2f2' },
    { icon: 'clock', title: 'Fast Turnaround', desc: 'Most orders complete in 30–60 minutes. Rush printing available for urgent deadlines.', color: '#0ea5e9', bg: '#f0f9ff' },
  ];
  return `
  <section class="py-24 px-[5%] bg-white">
    <div class="max-w-[1200px] mx-auto">
      <div class="text-center mb-14">
        <div class="text-[13px] font-semibold text-accent-500 uppercase tracking-[0.1em] mb-3">Why students love it</div>
        <h2 class="text-[clamp(28px,4vw,42px)] font-extrabold text-navy-900">Everything you need.<br/>Nothing you don't.</h2>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${features.map(f => `
          <div class="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center mb-4.5" style="background:${f.bg};color:${f.color}">
              <i data-lucide="${f.icon}" class="w-6 h-6"></i>
            </div>
            <h3 class="text-[17px] font-bold text-navy-900 mb-2">${f.title}</h3>
            <p class="text-sm text-gray-500 leading-relaxed">${f.desc}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderHowItWorks() {
  const steps = [
    { title: 'Upload your document', desc: "Drag & drop your PDF, DOCX, or PPTX file. We'll auto-detect the page count.", icon: 'upload' },
    { title: 'Choose print settings', desc: 'Select color, paper size, binding, and number of copies. Price updates instantly.', icon: 'printer' },
    { title: 'Pay & track', desc: 'Complete payment via Mobile Money or card. Track your order status in real-time.', icon: 'zap' },
    { title: 'Collect with QR', desc: "Get notified when ready. Show your QR code at the counter and you're done.", icon: 'check-circle' },
  ];
  return `
  <section id="how-it-works" class="py-24 px-[5%] bg-slate-50">
    <div class="max-w-[1200px] mx-auto">
      <div class="text-center mb-16">
        <div class="text-[13px] font-semibold text-accent-500 uppercase tracking-[0.1em] mb-3">Simple as 1-2-3-4</div>
        <h2 class="text-[clamp(28px,4vw,42px)] font-extrabold text-navy-900">From upload to pickup<br/>in minutes</h2>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        ${steps.map((s, i) => `
          <div class="text-center">
            <div class="inline-flex w-[72px] h-[72px] bg-white border-2 border-gray-200 rounded-full items-center justify-center text-accent-500 shadow-md mb-5 relative">
              <i data-lucide="${s.icon}" class="w-7 h-7"></i>
              <div class="absolute -top-2 -right-2 w-6 h-6 bg-navy-900 rounded-full text-[11px] font-bold text-white flex items-center justify-center">${i + 1}</div>
            </div>
            <h3 class="text-[17px] font-bold text-navy-900 mb-2.5">${s.title}</h3>
            <p class="text-sm text-gray-500 leading-relaxed">${s.desc}</p>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderPricing() {
  const plans = [
    { name: 'B&W Single-sided', price: '0.10', popular: false },
    { name: 'B&W Double-sided', price: '0.15', popular: false },
    { name: 'Color Single-sided', price: '0.30', popular: true },
    { name: 'Color Double-sided', price: '0.45', popular: false },
  ];
  return `
  <section class="py-24 px-[5%] bg-white">
    <div class="max-w-[900px] mx-auto">
      <div class="text-center mb-14">
        <div class="text-[13px] font-semibold text-accent-500 uppercase tracking-[0.1em] mb-3">Transparent pricing</div>
        <h2 class="text-[clamp(28px,4vw,42px)] font-extrabold text-navy-900">Simple, fair prices.<br/>No surprises.</h2>
        <p class="text-base text-gray-500 mt-4">All prices in GH₵. Binding and paper size extras calculated at checkout.</p>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        ${plans.map(p => `
          <div class="p-6 rounded-2xl text-center relative ${p.popular ? 'border-2 border-accent-500 bg-accent-50/50' : 'border border-gray-200'}">
            ${p.popular ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-500 text-white text-[11px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap">Most popular</div>` : ''}
            <div class="text-[13px] text-gray-500 mb-2.5">${p.name}</div>
            <div class="text-3xl font-extrabold text-navy-900">GH₵${p.price}</div>
            <div class="text-xs text-gray-400">per page</div>
          </div>`).join('')}
      </div>
      <div class="text-center">
        <button onclick="Store.set({route:'register'})" class="px-8 py-3.5 rounded-[10px] text-[15px] font-semibold bg-accent-500 text-white hover:bg-accent-600 transition inline-flex items-center gap-2 scale-tap">
          Start printing — it's free to register <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </button>
      </div>
    </div>
  </section>`;
}

function renderTestimonials() {
  return `
  <section class="py-24 px-[5%] bg-slate-50">
    <div class="max-w-[1200px] mx-auto">
      <div class="text-center mb-14">
        <div class="text-[13px] font-semibold text-accent-500 uppercase tracking-[0.1em] mb-3">Student reviews</div>
        <h2 class="text-[clamp(28px,4vw,42px)] font-extrabold text-navy-900">Loved by students<br/>across campus</h2>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${TESTIMONIALS.map(t => `
          <div class="card-hover bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
            <div class="flex gap-1 mb-4">${Array(t.rating).fill('<i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>').join('')}</div>
            <p class="text-sm text-gray-600 leading-relaxed mb-5">"${t.text}"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">${t.avatar}</div>
              <div><div class="text-sm font-semibold text-navy-900">${t.name}</div><div class="text-xs text-gray-400">${t.course}</div></div>
            </div>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderFAQ() {
  return `
  <section class="py-24 px-[5%] bg-white">
    <div class="max-w-[720px] mx-auto">
      <div class="text-center mb-14">
        <div class="text-[13px] font-semibold text-accent-500 uppercase tracking-[0.1em] mb-3">Got questions?</div>
        <h2 class="text-[clamp(28px,4vw,42px)] font-extrabold text-navy-900">Frequently asked</h2>
      </div>
      <div class="flex flex-col gap-3">
        ${FAQ.map((f, i) => `
          <div>
            <button onclick="Store.set({faqOpen: Store.state.faqOpen===${i}?null:${i}})" class="w-full bg-white border border-gray-200 rounded-xl px-5 py-4.5 flex justify-between items-center text-left hover:border-gray-300 transition">
              <span class="text-[15px] font-semibold text-navy-900">${f.q}</span>
              <i data-lucide="${Store.state.faqOpen === i ? 'chevron-up' : 'chevron-down'}" class="w-[18px] h-[18px] text-gray-400 flex-shrink-0"></i>
            </button>
            ${Store.state.faqOpen === i ? `<div class="px-5 py-4 bg-slate-50 rounded-b-xl text-sm text-gray-600 leading-relaxed -mt-1">${f.a}</div>` : ''}
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function renderFooter() {
  const cols = [
    ['Product', ['Upload & Print', 'Track Order', 'Pricing', 'Mobile App']],
    ['University', ['About', 'Print Locations', 'Operating Hours', 'Contact']],
    ['Support', ['Help Center', 'Report Issue', 'Privacy Policy', 'Terms']],
  ];
  return `
  <footer class="bg-navy-900 text-white/60 pt-16 pb-8 px-[5%]">
    <div class="max-w-[1200px] mx-auto">
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div>
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-8 h-8 bg-gradient-to-br from-accent-500 to-purple-500 rounded-lg flex items-center justify-center"><i data-lucide="printer" class="w-4 h-4 text-white"></i></div>
            <span class="font-display font-bold text-base text-white">PrintNow Campus</span>
          </div>
          <p class="text-sm leading-relaxed max-w-[280px]">Smart campus printing for the modern student. Upload, print, collect — it's that simple.</p>
        </div>
        ${cols.map(([title, links]) => `
          <div>
            <div class="text-[13px] font-bold text-white mb-4 uppercase tracking-wider">${title}</div>
            ${links.map(l => `<div class="text-sm mb-2.5 cursor-pointer hover:text-white transition">${l}</div>`).join('')}
          </div>`).join('')}
      </div>
      <div class="border-t border-white/10 pt-6 flex justify-between items-center flex-wrap gap-3">
        <div class="text-[13px]">© 2024 PrintNow Campus. All rights reserved.</div>
        <div class="text-[13px]">Built for University of Ghana · Accra Campus</div>
      </div>
    </div>
  </footer>`;
}

function renderLanding() {
  return `${renderNavbar()}${renderHero()}${renderFeatures()}${renderHowItWorks()}${renderPricing()}${renderTestimonials()}${renderFAQ()}${renderFooter()}`;
}
