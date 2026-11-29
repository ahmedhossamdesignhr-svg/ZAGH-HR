// Auto-migrated from the original monolithic index.html <script> block.
import { ACTION_PERMS, NAV_ITEMS } from '../core/constants.js';
import { closeModal, openModal, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 9: RBAC PERMISSIONS CENTER
    // -------------------------------------------------------------------------
    export function renderPermissions() {
      document.getElementById('view-container').innerHTML = `
        <div class="space-y-4">
          <div class="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200">
            <div><h3 class="font-bold text-slate-900 text-sm">مصفوفة صلاحيات المستخدمين (RBAC)</h3><p class="text-xs text-slate-500">تحكم فوري في الشاشات والإجراءات الحساسة لكل مستخدم</p></div>
            <button type="button" onclick="window.openAddUserModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">+ مستخدم جديد</button>
          </div>
          ${state.users.map(u => `
            <div class="bg-white rounded-2xl p-5 border ${u.id === Number(state.currentUserId) ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200'} space-y-3 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                <div><strong class="text-sm text-slate-900">${u.name}</strong> <span class="px-2 py-0.5 rounded bg-slate-100 font-mono font-bold text-indigo-700">${u.code || 'USR-' + u.id}</span> <span class="text-slate-500">(${u.role} • ${u.email})</span></div>
                <button type="button" onclick="window.switchActiveUser(${u.id})" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold">الدخول بحسابه</button>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div class="font-bold mb-1.5">الوحدات المسموحة:</div>
                  <div class="grid grid-cols-2 gap-1.5">
                    ${NAV_ITEMS.map(n => `
                      <label class="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-50 border border-slate-100 cursor-pointer">
                        <input type="checkbox" ${u.tabs.includes(n.id) ? 'checked' : ''} onchange="window.toggleUserTab(${u.id}, '${n.id}')" class="accent-indigo-600" />
                        <span class="truncate">${n.label}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
                <div>
                  <div class="font-bold mb-1.5">الصلاحيات التنفيذية:</div>
                  <div class="grid grid-cols-2 gap-1.5">
                    ${ACTION_PERMS.map(ap => `
                      <label class="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-50 border border-slate-100 cursor-pointer">
                        <input type="checkbox" ${u.actions[ap.key] ? 'checked' : ''} onchange="window.toggleUserAction(${u.id}, '${ap.key}')" class="accent-emerald-600" />
                        <span>${ap.label}</span>
                      </label>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }


    window.toggleUserTab = function(uid, tid) {
      const u = state.users.find(x => x.id === uid); if (!u) return;
      if (u.tabs.includes(tid)) u.tabs = u.tabs.filter(x => x !== tid); else u.tabs.push(tid);
      saveState(); renderApp();
    };

    window.toggleUserAction = function(uid, key) {
      const u = state.users.find(x => x.id === uid); if (!u) return;
      u.actions[key] = !u.actions[key]; saveState(); renderApp();
    };

    window.switchActiveUser = function(uid) {
      state.currentUserId = Number(uid); saveState(); showToast('تم التبديل بين الحسابات'); renderApp();
    };

    window.openAddUserModal = function() {
      const nextNum = String(state.users.length + 1).padStart(2, '0');
      const body = `
        <form id="add-usr-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">اسم المستخدم</label><input required name="name" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">كود الدخول (User Code)</label><input required dir="ltr" name="code" value="USR-${nextNum}" class="w-full px-3 py-2 rounded-xl border font-mono text-left" /></div>
          <div><label class="block font-bold mb-1">كلمة المرور (Password)</label><input required dir="ltr" name="password" value="123456" class="w-full px-3 py-2 rounded-xl border font-mono text-left" /></div>
          <div><label class="block font-bold mb-1">البريد الإلكتروني</label><input required type="email" name="email" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الدور</label><select name="role" class="w-full px-3 py-2 rounded-xl border bg-white"><option>أخصائي موارد بشرية</option><option>محاسب رواتب وضرائب</option><option>مدير قسم</option></select></div>
        </form>
      `;
      openModal('إضافة مستخدم جديد بكود وكلمة مرور', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitAddUser()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة</button>`);
    };

    window.submitAddUser = function() {
      const f = document.getElementById('add-usr-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      const id = Math.max(0, ...state.users.map(u => u.id)) + 1;
      state.users.push({ id, code: String(fd.get('code')).trim().toUpperCase(), password: String(fd.get('password')), name: fd.get('name'), email: fd.get('email'), role: fd.get('role'), active: true, tabs: ['dashboard', 'attendance', 'contracts', 'employees'], actions: { canAddEmp: true, canEditEmp: true, canDeleteEmp: false, canManageGeo: false, canViewPayroll: false, canSendEmails: true } });
      saveState(); closeModal(); showToast('تمت إضافة المستخدم بكود الدخول وكلمة المرور'); renderPermissions();
    };

