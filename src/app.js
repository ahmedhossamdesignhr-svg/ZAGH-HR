// Auto-migrated from the original monolithic index.html <script> block.
import { EN_NAV, NAV_ITEMS } from './core/constants.js';
import { applyWhiteLabelBranding, renderSettingsMedical } from './views/settingsMedical.js';
import { canAccessTab, destroyCharts, getCurrentUser, hasPerm } from './core/helpers.js';
import { renderAlerts } from './views/alerts.js';
import { renderAttendance } from './views/attendance.js';
import { renderAuditTrail } from './views/auditTrail.js';
import { renderContracts } from './views/contracts.js';
import { renderDashboard } from './views/dashboard.js';
import { renderEOSB } from './views/eosb.js';
import { renderESS } from './views/ess.js';
import { renderEmployees } from './views/employees.js';
import { renderEnterpriseHub } from './views/enterpriseHub.js';
import { renderExpensesRoster } from './views/expensesRoster.js';
import { renderLeavesPerf } from './views/leavesPerf.js';
import { renderLoansAssets } from './views/loansAssets.js';
import { renderOrgAnalytics } from './views/orgAnalytics.js';
import { renderPayroll } from './views/payroll.js';
import { renderPermissions } from './views/permissions.js';
import { renderRecruitment } from './views/recruitment.js';
import { saveState, state } from './core/state.js';
import { refreshIcons } from './ui/icons.js';


    // =========================================================================
    // 6. GLOBAL INTERACTIVE HANDLERS
    // =========================================================================
    window.goTab = function(tabId) {
      if (canAccessTab(tabId)) { state.activeTab = tabId; saveState(); renderApp(); }
    };


    export function applyThemeAndLang() {
      const isEn = state.lang === 'en';
      document.documentElement.dir = isEn ? 'ltr' : 'rtl';
      document.documentElement.lang = isEn ? 'en' : 'ar';
      document.body.classList.toggle('dark-mode', Boolean(state.darkMode));
      const langBtn = document.getElementById('lang-toggle-btn');
      if (langBtn) langBtn.textContent = isEn ? 'عربي (RTL)' : 'EN (LTR)';
    }


    export function renderNav() {
      const nav = document.getElementById('nav-list');
      nav.innerHTML = NAV_ITEMS.filter(i => canAccessTab(i.id)).map(i => `
        <button type="button" data-tab="${i.id}" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
          state.activeTab === i.id ? 'bg-indigo-600 text-white shadow' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }">
          <i data-lucide="${i.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="truncate">${state.lang === "en" && EN_NAV[i.id] ? EN_NAV[i.id].label : i.label}</span>
        </button>
      `).join('');
      document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => {
        state.activeTab = b.dataset.tab; saveState();
        document.getElementById('sidebar').classList.add('translate-x-full');
        document.getElementById('sidebar-overlay').classList.add('hidden');
        renderApp();
      }));
    }


    export function updateAuthUI() {
      const loginEl = document.getElementById('login-screen');
      if (!loginEl) return;
      if (state.isLoggedIn) loginEl.classList.add('hidden');
      else loginEl.classList.remove('hidden');
    }


    export function renderApp() {
      updateAuthUI();
      destroyCharts();
      const cur = getCurrentUser();
      if (cur && !canAccessTab(state.activeTab)) state.activeTab = cur.tabs[0] || 'dashboard';
      const coSel = document.getElementById('active-company-select');
      if (coSel && Array.isArray(state.companies)) {
        coSel.innerHTML = state.companies.map(c => `<option value="${c.id}" ${Number(state.activeCompanyId) === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
      }
      const sel = document.getElementById('active-user-select');
      if (sel) sel.innerHTML = state.users.filter(u => u.active).map(u => `<option value="${u.id}" ${u.id === cur.id ? 'selected' : ''}>${u.name} (${u.role})</option>`).join('');
      document.getElementById('quick-add-emp-btn').classList.toggle('hidden', !hasPerm('canAddEmp'));

      renderNav();
      const meta = NAV_ITEMS.find(n => n.id === state.activeTab) || NAV_ITEMS[0];
      applyThemeAndLang();
      applyWhiteLabelBranding();
      document.getElementById('page-title').textContent = (state.lang === 'en' && EN_NAV[meta.id]) ? EN_NAV[meta.id].label : meta.label;
      document.getElementById('page-subtitle').textContent = (state.lang === 'en' && EN_NAV[meta.id]) ? EN_NAV[meta.id].subtitle : meta.subtitle;

      switch (state.activeTab) {
        case 'dashboard': renderDashboard(); break;
        case 'attendance': renderAttendance(); break;
        case 'contracts': renderContracts(); break;
        case 'payroll': renderPayroll(); break;
        case 'alerts': renderAlerts(); break;
        case 'employees': renderEmployees(); break;
        case 'recruitment': renderRecruitment(); break;
        case 'leaves_perf': renderLeavesPerf(); break;
        case 'loans_assets': renderLoansAssets(); break;
        case 'eosb': renderEOSB(); break;
        case 'ess': renderESS(); break;
        case 'org_analytics': renderOrgAnalytics(); break;
        case 'expenses_roster': renderExpensesRoster(); break;
        case 'enterprise_hub': renderEnterpriseHub(); break;
        case 'audit': renderAuditTrail(); break;
        case 'settings_medical': renderSettingsMedical(); break;
        case 'permissions': renderPermissions(); break;
        default: renderDashboard();
      }
      refreshIcons();
    }

