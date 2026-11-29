// Auto-migrated from the original monolithic index.html <script> block.
import { daysUntil } from './payrollEngine.js';
import { getDefaultState, state } from './state.js';
import { refreshIcons } from '../ui/icons.js';

    export let chartInstances = {};


    // =========================================================================
    // 4. HELPERS & RBAC
    // =========================================================================
    export function formatEGP(num) {
      return new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 2 }).format(Number(num) || 0) + ' ج.م';
    }


    export function getCurrentUser() {
      const users = Array.isArray(state.users) ? state.users : getDefaultState().users;
      return users.find(u => u.id === Number(state.currentUserId) && u.active) || users.find(u => u.active) || users[0];
    }


    export function canAccessTab(tabId) {
      const u = getCurrentUser();
      return Boolean(u && Array.isArray(u.tabs) && u.tabs.includes(tabId));
    }


    export function hasPerm(permKey) {
      const u = getCurrentUser();
      return Boolean(u && u.actions && u.actions[permKey]);
    }


    export function logAudit(action, target, details, severity = 'عادي') {
      const u = getCurrentUser();
      if (!Array.isArray(state.auditLog)) state.auditLog = [];
      const now = new Date();
      const ts = '2026-11-28 ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      state.auditLog.unshift({
        id: Date.now() + Math.floor(Math.random() * 100),
        timestamp: ts,
        actor: u ? u.name : 'النظام',
        role: u ? u.role : 'System',
        action,
        target,
        details,
        severity
      });
    }


    export function generateLiveAlerts() {
      const alerts = [];
      state.employees.forEach(e => {
        const dLeft = daysUntil(e.contractEnd);
        if (dLeft <= 45) {
          alerts.push({
            id: 'c_' + e.id,
            category: 'عقود',
            severity: dLeft <= 15 ? 'high' : 'med',
            empId: e.id,
            to: e.email || 'hr@company.com',
            title: dLeft < 0 ? `عقد منتهي: ${e.name}` : `قرب انتهاء عقد: ${e.name} (متبقي ${dLeft} يوم)`,
            body: `تحية طيبة،\nنحيطكم علمًا بأن عقد الموظف/ة (${e.name} - ${e.code}) ينتهي بتاريخ ${e.contractEnd} (متبقي ${dLeft} يوم). يرجى مراجعة قرار التجديد أو إجراءات إخلاء الطرف.\nإدارة الموارد البشرية`
          });
        }
        if (!e.docs.includes('s1')) {
          alerts.push({
            id: 's1_' + e.id,
            category: 'مستندات وتأمينات',
            severity: 'high',
            empId: e.id,
            to: 'hr.ops@company.com',
            title: `مطلوب استمارة س1 فورًا: ${e.name}`,
            body: `تنبيه امتثال تأميني:\nلم يتم استيفاء استمارة س1 للموظف (${e.name} - تاريخ التعيين ${e.hireDate}). المهلة القانونية هي 14 يومًا طبقًا لقانون 148 لسنة 2019.`
          });
        }
      });
      state.attendanceLogs.filter(l => l.geoStatus === 'خارج النطاق').forEach(l => {
        const emp = state.employees.find(e => e.id === l.empId);
        if (emp) {
          alerts.push({
            id: 'geo_' + l.id,
            category: 'بصمة GPS',
            severity: 'med',
            empId: emp.id,
            to: 'managers@company.com',
            title: `بصمة خارج النطاق الجغرافي: ${emp.name} (${l.distance} متر)`,
            body: `تنبيه حضور GPS:\nقام الموظف (${emp.name}) بتسجيل ${l.type} الساعة ${l.time} من مسافة ${l.distance} متر عن مقر الشركة (${state.geofence.hqName}). يرجى المراجعة والاعتماد.`
          });
        }
      });
      state.leaveRequests.filter(r => r.status === 'معلق').forEach(r => {
        const emp = state.employees.find(e => e.id === r.empId);
        if (emp) {
          alerts.push({
            id: 'lv_' + r.id,
            category: 'إجازات',
            severity: 'info',
            empId: emp.id,
            to: 'managers@company.com',
            title: `طلب إجازة معلق: ${emp.name} (${r.type} - ${r.days} يوم)`,
            body: `يوجد طلب ${r.type} معلق للموظف (${emp.name}) من ${r.from} إلى ${r.to}. يرجى الاعتماد أو الرفض عبر النظام.`
          });
        }
      });
      return alerts;
    }


    export function showToast(msg, type = 'success') {
      const box = document.getElementById('toast-container');
      const cls = type === 'error' ? 'bg-rose-600' : type === 'warning' ? 'bg-amber-600' : 'bg-slate-900';
      const el = document.createElement('div');
      el.className = `${cls} text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold`;
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }


    export function openModal(title, bodyHtml, footerHtml) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = bodyHtml;
      document.getElementById('modal-footer').innerHTML = footerHtml;
      const b = document.getElementById('modal-backdrop');
      b.classList.remove('hidden');
      b.classList.add('flex');
      refreshIcons();
    }


    export function closeModal() {
      const b = document.getElementById('modal-backdrop');
      b.classList.add('hidden');
      b.classList.remove('flex');
    }

    window.closeModal = closeModal;


    export function destroyCharts() {
      Object.values(chartInstances).forEach(c => { if (c && c.destroy) c.destroy(); });
      chartInstances = {};
    }

