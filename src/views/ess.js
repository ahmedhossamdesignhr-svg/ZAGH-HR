// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, formatEGP, getCurrentUser, openModal, showToast } from '../core/helpers.js';
import { getEmpPayroll, getEmpShift } from '../core/payrollEngine.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 9C: EMPLOYEE SELF-SERVICE PORTAL (ESS)
    // -------------------------------------------------------------------------
    export function renderESS() {
      const curUser = getCurrentUser();
      const myEmpId = curUser && curUser.linkedEmpId ? curUser.linkedEmpId : state.employees[0].id;
      const emp = state.employees.find(e => e.id === myEmpId) || state.employees[0];
      const p = getEmpPayroll(emp);
      const sh = getEmpShift(emp);
      const myLeaves = state.leaveRequests.filter(r => r.empId === emp.id);
      const myPunches = state.attendanceLogs.filter(l => l.empId === emp.id);
      const myAssets = (state.assets || []).filter(a => a.empId === emp.id && a.status === 'مسلّمة للموظف');

      document.getElementById('view-container').innerHTML = `
        <div class="space-y-6">
          <!-- Personal Banner -->
          <div class="bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
            <div>
              <div class="text-xs text-amber-400 font-bold">بوابة الخدمة الذاتية للموظف — ZAGH HR (بياناتك الشخصية فقط)</div>
              <h3 class="text-xl font-extrabold mt-1">مرحبًا، ${emp.name}</h3>
              <p class="text-xs text-slate-300 mt-0.5">${emp.title} • ${emp.dept} • مواعيد عملك المعتمدة: <strong class="text-amber-300 tabular-nums">${sh.start} – ${sh.end}</strong></p>
            </div>
            <div class="flex flex-wrap gap-2 text-xs">
              <button type="button" onclick="window.openPayslip(${emp.id})" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold">قسيمة راتبي (Payslip)</button>
              <button type="button" onclick="window.openESSLeaveModal(${emp.id})" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold">طلب إجازة</button>
              <button type="button" onclick="window.openShiftChangeModal(${emp.id})" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">طلب تعديل مواعيدي</button>
            </div>
          </div>

          <!-- Personal KPIs -->
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs tabular-nums">
            <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">صافي الراتب المتوقع</div><div class="text-xl font-extrabold text-emerald-700 mt-1">${formatEGP(p.net)}</div><div class="text-[11px] text-slate-400">بعد التأمين والضريبة والسلف</div></div>
            <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">رصيد إجازاتي المتبقي</div><div class="text-xl font-extrabold text-indigo-700 mt-1">${emp.annualBalance - emp.usedAnnual} يوم</div><div class="text-[11px] text-slate-400">من أصل ${emp.annualBalance} يومًا سنويًا</div></div>
            <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">أقساط السلف والجزاءات</div><div class="text-xl font-extrabold text-rose-600 mt-1">-${formatEGP(p.auto.totalAuto)}</div><div class="text-[11px] text-slate-400">سلف: ${formatEGP(p.auto.loanDed)} • جزاءات: ${formatEGP(p.auto.penDed)}</div></div>
            <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">العُهد المسجلة باسمي</div><div class="text-xl font-extrabold text-amber-600 mt-1">${myAssets.length} عهدة</div><div class="text-[11px] text-slate-400 truncate">${myAssets.map(a => a.name).join('، ') || 'لا توجد عُهد'}</div></div>
          </div>

          <!-- Personal Remote Attendance & History -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
            <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
              <h4 class="font-bold text-slate-900 text-sm">تسجيل حضوري وانصرافي عن بُعد (وفق مواعيدي ${sh.start} – ${sh.end})</h4>
              <div class="flex gap-2">
                <button type="button" onclick="window.essQuickPunch(${emp.id}, 'حضور')" class="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">بصمة حضور الآن</button>
                <button type="button" onclick="window.essQuickPunch(${emp.id}, 'انصراف')" class="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold">بصمة انصراف الآن</button>
              </div>
              <div class="space-y-1.5 pt-2 max-h-48 overflow-y-auto">
                ${myPunches.length ? myPunches.map(l => `
                  <div class="p-2.5 rounded-lg bg-slate-50 border flex justify-between tabular-nums">
                    <span><strong>${l.type}</strong> — ${l.date} (${l.time})</span>
                    <span class="text-indigo-700 font-bold">${l.geoStatus}</span>
                  </div>
                `).join('') : '<div class="text-slate-400">لا توجد حركات بصمة مسجلة اليوم.</div>'}
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 space-y-3">
              <h4 class="font-bold text-slate-900 text-sm">سجل طلباتي (إجازات وتعديل مواعيد)</h4>
              <div class="space-y-2 max-h-56 overflow-y-auto">
                ${myLeaves.map(r => `
                  <div class="p-2.5 rounded-xl bg-slate-50 border flex justify-between items-center">
                    <div><strong>${r.type}</strong> (${r.days} يوم) • ${r.from}</div>
                    <span class="px-2 py-0.5 rounded-full font-bold ${r.status === 'معتمد' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${r.status}</span>
                  </div>
                `).join('')}
                ${(state.shiftChangeRequests || []).filter(r => r.empId === emp.id).map(r => `
                  <div class="p-2.5 rounded-xl bg-indigo-50/50 border border-indigo-100 flex justify-between items-center">
                    <div><strong>تعديل شيفت:</strong> ${r.newStart} – ${r.newEnd}</div>
                    <span class="px-2 py-0.5 rounded-full font-bold ${r.status === 'معتمد' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${r.status}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }


    window.essQuickPunch = function(empId, type) {
      state.remoteDraft = { empId: Number(empId), useCustomTime: false, customTime: '' };
      window.recordRemoteShiftPunch(type);
      renderESS();
    };

    window.openESSLeaveModal = function(empId) {
      const body = `
        <form id="ess-lv-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div><label class="block font-bold mb-1">نوع الإجازة</label><select name="type" class="w-full px-3 py-2 rounded-xl border bg-white"><option>إجازة سنوية</option><option>إجازة عارضة</option><option>إجازة مرضية</option></select></div>
          <div><label class="block font-bold mb-1">عدد الأيام</label><input required type="number" min="1" name="days" value="1" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">من</label><input required type="date" name="from" value="2026-12-01" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">إلى</label><input required type="date" name="to" value="2026-12-01" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">السبب</label><input required name="reason" value="ظرف شخصي" class="w-full px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      openModal('تقديم طلب إجازة جديد', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitESSLeave(${empId})" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إرسال الطلب</button>`);
    };

    window.submitESSLeave = function(empId) {
      const f = document.getElementById('ess-lv-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      state.leaveRequests.unshift({ id: Date.now(), empId: Number(empId), type: fd.get('type'), days: Number(fd.get('days')) || 1, from: fd.get('from'), to: fd.get('to'), reason: fd.get('reason'), status: 'معلق' });
      saveState(); closeModal(); showToast('تم إرسال طلب إجازتك للإدارة للمراجعة'); renderESS();
    };

