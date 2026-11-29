// Auto-migrated from the original monolithic index.html <script> block.
// This is the bootstrap/wiring entry point: it imports every feature module
// (for its side-effect of attaching window.* handlers) and wires up the
// top-level DOM event listeners that used to sit at the bottom of the script.
import { applyThemeAndLang, renderApp } from './app.js';
import { closeModal, showToast } from './core/helpers.js';
import { getDefaultState, saveState, setState, state, updateSyncDot } from './core/state.js';

import './auth/login.js';
import './cloudSync/gasTemplate.js';
import './cloudSync/syncModal.js';
import './core/constants.js';
import './core/payrollEngine.js';
import './reports/exports.js';
import './reports/reportsCenter.js';
import './ui/commandPalette.js';
import './ui/pwaInstall.js';
import './ui/signaturePad.js';
import './views/alerts.js';
import './views/attendance.js';
import './views/auditTrail.js';
import './views/contracts.js';
import './views/dashboard.js';
import './views/employees.js';
import './views/enterpriseHub.js';
import './views/eosb.js';
import './views/ess.js';
import './views/expensesRoster.js';
import './views/leavesPerf.js';
import './views/loansAssets.js';
import './views/orgAnalytics.js';
import './views/payroll.js';
import './views/permissions.js';
import './views/recruitment.js';
import './views/settingsMedical.js';


    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('translate-x-full');
      document.getElementById('sidebar-overlay').classList.remove('hidden');
    });

    document.getElementById('close-sidebar-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('translate-x-full');
      document.getElementById('sidebar-overlay').classList.add('hidden');
    });

    document.getElementById('sidebar-overlay').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('translate-x-full');
      document.getElementById('sidebar-overlay').classList.add('hidden');
    });

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);

    document.getElementById('quick-add-emp-btn').addEventListener('click', window.openAddEmpModal);

    document.getElementById('reports-center-btn').addEventListener('click', () => window.openReportsCenter('report', 'monthly'));

    document.getElementById('sync-settings-btn').addEventListener('click', window.openSyncModal);

    document.getElementById('active-company-select').addEventListener('change', ev => window.switchCompany(ev.target.value));

    document.getElementById('active-user-select').addEventListener('change', ev => window.switchActiveUser(ev.target.value));

    document.getElementById('login-form').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const code = (document.getElementById('login-code').value || '').trim().toUpperCase();
      const pass = document.getElementById('login-pass').value || '';
      const errBox = document.getElementById('login-error');
      const user = (state.users || []).find(u => String(u.code || '').toUpperCase() === code && String(u.password || '') === pass);
      if (!user) {
        errBox.textContent = 'كود المستخدم أو كلمة المرور غير صحيحة';
        errBox.classList.remove('hidden');
        return;
      }
      if (!user.active) {
        errBox.textContent = 'هذا الحساب معطّل حاليًا، يرجى التواصل مع مدير النظام';
        errBox.classList.remove('hidden');
        return;
      }
      errBox.classList.add('hidden');
      state.isLoggedIn = true;
      state.currentUserId = user.id;
      state.activeTab = (user.tabs && user.tabs[0]) || 'dashboard';
      saveState();
      showToast(`مرحبًا ${user.name} — تم تسجيل الدخول بنجاح`);
      renderApp();
    });


    document.getElementById('toggle-pass-btn').addEventListener('click', () => {
      const inp = document.getElementById('login-pass');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });


    document.getElementById('global-search-btn').addEventListener('click', window.openGlobalSearchModal);

    window.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') {
        ev.preventDefault();
        if (state.isLoggedIn) window.openGlobalSearchModal();
      } else if (ev.key === 'Escape') {
        closeModal();
      }
    });

    document.getElementById('lang-toggle-btn').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'ar' : 'en';
      saveState(); renderApp();
      showToast(state.lang === 'en' ? 'Switched interface to English (LTR)' : 'تم التبديل إلى اللغة العربية (RTL)');
    });

    document.getElementById('dark-toggle-btn').addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      saveState(); applyThemeAndLang();
      showToast(state.darkMode ? 'تم تفعيل الوضع الليلي (Dark Mode)' : 'تم تفعيل الوضع النهاري (Light Mode)');
    });

    document.getElementById('pwa-install-btn').addEventListener('click', window.openPWAModal);

    document.getElementById('logout-btn').addEventListener('click', () => {
      state.isLoggedIn = false;
      saveState();
      document.getElementById('login-pass').value = '';
      showToast('تم تسجيل الخروج بنجاح');
      renderApp();
    });


    document.getElementById('reset-demo-btn').addEventListener('click', () => {
      setState(getDefaultState()); saveState(); showToast('تمت استعادة البيانات الافتراضية'); renderApp();
    });


    // Service worker registration is now handled by vite-plugin-pwa
    // (auto-injected into the built HTML), which also knows how to precache
    // every hashed asset the build produces — the manual registration that
    // used to live here only pointed at a static, hand-maintained sw.js.

    window.addEventListener('DOMContentLoaded', () => { renderApp(); updateSyncDot(); });

