// ===== RENDER: AUTH PAGES =====

function authLayout(title, subtitle, innerHtml) {
  return `
  <div class="min-h-screen hero-bg flex items-center justify-center p-6">
    <div class="bg-white rounded-3xl p-10 sm:p-12 w-full max-w-[440px] relative shadow-2xl animate-fade-up">
      <button onclick="Store.set({route:'landing'})" class="bg-transparent border-0 cursor-pointer flex items-center gap-1.5 text-gray-500 text-[13px] mb-7 hover:text-gray-700 transition">
        <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to home
      </button>
      <div class="flex items-center gap-2.5 mb-7">
        <div class="w-9 h-9 bg-gradient-to-br from-accent-500 to-purple-500 rounded-[10px] flex items-center justify-center"><i data-lucide="printer" class="w-[18px] h-[18px] text-white"></i></div>
        <span class="font-display font-bold text-base text-navy-900">PrintNow Campus</span>
      </div>
      <h1 class="text-[26px] font-extrabold text-navy-900 mb-1.5">${title}</h1>
      <p class="text-sm text-gray-500 mb-8">${subtitle}</p>
      ${innerHtml}
    </div>
  </div>`;
}

function renderLogin() {
  const inner = `
    <div class="flex gap-2 mb-6">
      ${['student', 'operator', 'admin'].map(r => `
        <button onclick="quickLogin('${r}')" class="flex-1 py-2 px-1 text-[11px] font-semibold capitalize bg-slate-100 border border-gray-200 rounded-lg cursor-pointer text-gray-600 hover:bg-slate-200 transition">Demo: ${r}</button>
      `).join('')}
    </div>
    <div class="flex items-center gap-3 mb-6">
      <div class="flex-1 h-px bg-gray-200"></div><span class="text-xs text-gray-400">or sign in with email</span><div class="flex-1 h-px bg-gray-200"></div>
    </div>
    <form id="login-form">
      <div class="mb-4">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">University email</label>
        <div class="relative">
          <i data-lucide="mail" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="login-email" type="email" placeholder="you@ug.edu.gh" required class="w-full pl-10 pr-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" />
        </div>
      </div>
      <div class="mb-6">
        <div class="flex justify-between mb-1.5">
          <label class="block text-[13px] font-semibold text-navy-700">Password</label>
          <button type="button" onclick="Store.set({route:'forgot'})" class="bg-transparent border-0 text-[13px] text-accent-500 cursor-pointer font-medium">Forgot password?</button>
        </div>
        <div class="relative">
          <i data-lucide="lock" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="login-password" type="password" placeholder="••••••••" required class="w-full pl-10 pr-11 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" />
          <button type="button" onclick="togglePw('login-password', this)" class="absolute right-3.5 top-1/2 -translate-y-1/2 bg-transparent border-0 cursor-pointer text-gray-400">
            <i data-lucide="eye" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
      <button type="submit" class="w-full justify-center py-3.5 rounded-[10px] text-[15px] font-semibold bg-accent-500 text-white hover:bg-accent-600 transition scale-tap">Sign in</button>
    </form>
    <p class="text-center mt-6 text-sm text-gray-500">Don't have an account?
      <button onclick="Store.set({route:'register'})" class="bg-transparent border-0 text-accent-500 font-semibold cursor-pointer text-sm">Register now</button>
    </p>`;
  return authLayout('Welcome back', 'Sign in to your PrintNow account', inner);
}

function renderRegister() {
  const depts = ['Computer Science', 'Engineering', 'Business Admin', 'Law', 'Medicine', 'Arts', 'Sciences', 'Social Sciences'];
  const inner = `
    <form id="register-form">
      <div class="mb-4">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Full name</label>
        <div class="relative"><i data-lucide="user" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="reg-name" required placeholder="Kwame Asante" class="w-full pl-10 pr-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" /></div>
      </div>
      <div class="mb-4">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">University email</label>
        <div class="relative"><i data-lucide="mail" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="reg-email" type="email" required placeholder="you@ug.edu.gh" class="w-full pl-10 pr-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" /></div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div class="mb-4">
          <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Student ID</label>
          <div class="relative"><i data-lucide="book-open" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input id="reg-sid" required placeholder="10XXXXXX" class="w-full pl-10 pr-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" /></div>
        </div>
        <div class="mb-4">
          <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Department</label>
          <select id="reg-dept" required class="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition bg-white">
            <option value="">Select dept.</option>
            ${depts.map(d => `<option>${d}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="mb-2">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">Password</label>
        <div class="relative"><i data-lucide="lock" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="reg-password" type="password" required placeholder="Min. 6 characters" class="w-full pl-10 pr-11 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" />
          <button type="button" onclick="togglePw('reg-password', this)" class="absolute right-3.5 top-1/2 -translate-y-1/2 bg-transparent border-0 cursor-pointer text-gray-400"><i data-lucide="eye" class="w-4 h-4"></i></button>
        </div>
      </div>
      <button type="submit" class="w-full justify-center py-3.5 rounded-[10px] text-[15px] font-semibold bg-accent-500 text-white hover:bg-accent-600 transition mt-3 scale-tap">Create account — it's free</button>
      <p class="text-[11px] text-gray-400 text-center mt-3">By registering you agree to our Terms of Service and Privacy Policy</p>
    </form>
    <p class="text-center mt-4 text-sm text-gray-500">Already have an account?
      <button onclick="Store.set({route:'login'})" class="bg-transparent border-0 text-accent-500 font-semibold cursor-pointer text-sm">Sign in</button>
    </p>`;
  return authLayout('Create account', 'Join thousands of students printing smarter', inner);
}

function renderForgot() {
  const inner = Store.state._resetSent ? `
    <div class="text-center py-6">
      <div class="text-5xl mb-4">📧</div>
      <h3 class="text-lg font-bold text-navy-900 mb-2">Check your email</h3>
      <p class="text-sm text-gray-500">We sent a reset link to <strong>${Store.state._resetEmail}</strong>. Check your inbox and follow the instructions.</p>
    </div>` : `
    <form id="forgot-form">
      <div class="mb-6">
        <label class="block text-[13px] font-semibold text-navy-700 mb-1.5">University email</label>
        <div class="relative"><i data-lucide="mail" class="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input id="forgot-email" type="email" required placeholder="you@ug.edu.gh" class="w-full pl-10 pr-4 py-3 border-[1.5px] border-gray-200 rounded-[10px] text-sm focus:border-accent-500 focus:ring-[3px] focus:ring-accent-500/10 transition" /></div>
      </div>
      <button type="submit" class="w-full justify-center py-3.5 rounded-[10px] text-[15px] font-semibold bg-accent-500 text-white hover:bg-accent-600 transition scale-tap">Send reset link</button>
    </form>`;
  return authLayout('Reset password', "We'll send you a link to reset your password", inner);
}

function togglePw(id, btn) {
  const input = document.getElementById(id);
  const isPw = input.type === 'password';
  input.type = isPw ? 'text' : 'password';
  btn.innerHTML = `<i data-lucide="${isPw ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>`;
  lucide.createIcons();
}

function quickLogin(role) {
  const creds = { student: 'kwame@ug.edu.gh', operator: 'operator@printnow.gh', admin: 'admin@printnow.gh' };
  Store.login(creds[role], 'any');
}
