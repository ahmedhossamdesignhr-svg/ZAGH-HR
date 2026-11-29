// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, formatEGP, openModal, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 9A: LOANS, ASSETS CUSTODY & DISCIPLINARY PENALTIES (AUTO PAYROLL)
    // -------------------------------------------------------------------------
    export function renderLoansAssets() {
      const activeLoansTotal = (state.loans || []).filter(l => l.status === 'نشط').reduce((sum, l) => sum + ((l.months - l.paidMonths) * l.monthlyInstallment), 0);
      const monthlyInstallments = (state.loans || []).filter(l => l.status === 'نشط').reduce((sum, l) => sum + l.monthlyInstallment, 0);
      const activePenTotal = (state.penalties || []).filter(p => p.status === 'مفعّل على الراتب').reduce((sum, p) => sum + p.amount, 0);
      const activeAssetsCount = (state.assets || []).filter(a => a.status === 'مسلّمة للموظف').length;

      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs tabular-nums">
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">إجمالي السلف المتبقية</div><div class="text-xl font-extrabold text-indigo-700 mt-1">${formatEGP(activeLoansTotal)}</div><div class="text-[11px] text-slate-500">أقساط تُخصم شهريًا: ${formatEGP(monthlyInstallments)}</div></div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">الجزاءات المفعلة على الراتب</div><div class="text-xl font-extrabold text-rose-600 mt-1">${formatEGP(activePenTotal)}</div><div class="text-[11px] text-slate-500">تُخصم تلقائيًا في كشف الرواتب</div></div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">العُهد المسلّمة للموظفين</div><div class="text-xl font-extrabold text-amber-600 mt-1">${activeAssetsCount} عهدة نشطة</div><div class="text-[11px] text-slate-500">مرتبطة تلقائيًا بإخلاء الطرف</div></div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <!-- Loans -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-sm">إدارة السلف وجدولة الأقساط (خصم تلقائي)</h3>
              <button type="button" onclick="window.openAddLoanModal()" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold">+ إضافة سلفة</button>
            </div>
            <div class="space-y-2.5">
              ${(state.loans || []).map(l => {
                const emp = state.employees.find(e => e.id === l.empId);
                const remAmt = Math.max(0, (l.months - l.paidMonths) * l.monthlyInstallment);
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 tabular-nums">
                    <div>
                      <div class="font-bold text-slate-900">${emp ? emp.name : 'موظف'} — إجمالي ${formatEGP(l.amount)}</div>
                      <div class="text-[11px] text-slate-500">القسط الشهري: <strong class="text-rose-700">${formatEGP(l.monthlyInstallment)}</strong> • مسدد ${l.paidMonths}/${l.months} شهر • المتبقي: ${formatEGP(remAmt)}</div>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${l.status === 'نشط' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${l.status}</span>
                      ${l.status === 'نشط' ? `<button type="button" onclick="window.payLoanInstallment(${l.id})" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">سداد قسط</button>` : ''}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Disciplinary Penalties linked to Payroll -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-sm">سجل الجزاءات والخصم التلقائي من الراتب</h3>
              <button type="button" onclick="window.openAddPenaltyModal()" class="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-bold">+ تسجيل جزاء</button>
            </div>
            <div class="space-y-2.5">
              ${(state.penalties || []).map(p => {
                const emp = state.employees.find(e => e.id === p.empId);
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 tabular-nums">
                    <div>
                      <div class="font-bold text-slate-900">${emp ? emp.name : 'موظف'} — خصم ${p.daysDeducted} يوم (${formatEGP(p.amount)})</div>
                      <div class="text-[11px] text-slate-500">${p.violation} • ${p.date}</div>
                    </div>
                    <button type="button" onclick="window.togglePenaltyStatus(${p.id})" class="px-2.5 py-1 rounded-lg font-bold ${p.status === 'مفعّل على الراتب' ? 'bg-rose-100 text-rose-800' : 'bg-slate-200 text-slate-600'}">${p.status}</button>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Assets Custody Register -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">سجل العُهد والأصول (مرتبط بإخلاء الطرف)</h3>
              <p class="text-[11px] text-slate-500">أي عهدة غير مستردة تظهر تلقائيًا كعائق في حاسبة التسوية النهائية</p>
            </div>
            <button type="button" onclick="window.openAddAssetModal()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold">+ تسليم عهدة</button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-right">
              <thead class="bg-slate-50 border-b font-bold text-slate-600">
                <tr><th class="px-3 py-2.5">الموظف</th><th class="px-3 py-2.5">العهدة / السيريال</th><th class="px-3 py-2.5">الفئة</th><th class="px-3 py-2.5">تاريخ التسليم</th><th class="px-3 py-2.5">الحالة / إجراء</th></tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${(state.assets || []).map(a => {
                  const emp = state.employees.find(e => e.id === a.empId);
                  return `
                    <tr>
                      <td class="px-3 py-2.5 font-bold">${emp ? emp.name : 'موظف'}</td>
                      <td class="px-3 py-2.5">${a.name} <span class="text-[10px] text-slate-400 font-mono">(${a.serial})</span></td>
                      <td class="px-3 py-2.5 text-slate-600">${a.category}</td>
                      <td class="px-3 py-2.5 tabular-nums">${a.assignedDate}</td>
                      <td class="px-3 py-2.5">
                        <div class="inline-flex items-center gap-1.5">
                          <button type="button" onclick="window.toggleAssetStatus(${a.id})" class="px-2.5 py-1 rounded-lg font-bold ${a.status === 'مسلّمة للموظف' ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-100 text-emerald-800'}">${a.status}</button>
                          <button type="button" onclick="window.openESignModal('asset', ${a.id})" class="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold">${state.signatures && state.signatures['asset_' + a.id] ? '✓ موقّع' : '✍️ توقيع'}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }


    window.openAddLoanModal = function() {
      const body = `
        <form id="add-loan-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div><label class="block font-bold mb-1">قيمة السلفة (ج.م)</label><input required type="number" min="500" name="amount" value="6000" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
          <div><label class="block font-bold mb-1">عدد أشهر السداد</label><input required type="number" min="1" max="24" name="months" value="6" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">السبب</label><input required name="reason" value="سلفة شخصية" class="w-full px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      openModal('إضافة سلفة موظف (تُخصم تلقائيًا من الراتب)', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitLoan()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">اعتماد السلفة</button>`);
    };

    window.submitLoan = function() {
      const f = document.getElementById('add-loan-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      const amt = Number(fd.get('amount')) || 1000;
      const mos = Math.max(1, Number(fd.get('months')) || 1);
      if (!Array.isArray(state.loans)) state.loans = [];
      state.loans.unshift({ id: Date.now(), empId: Number(fd.get('empId')), amount: amt, months: mos, monthlyInstallment: Math.round((amt / mos) * 100) / 100, paidMonths: 0, startDate: '2026-11-27', reason: fd.get('reason'), status: 'نشط' });
      saveState(); closeModal(); showToast('تم تسجيل السلفة وربط القسط بكشف الرواتب تلقائيًا'); renderApp();
    };

    window.payLoanInstallment = function(id) {
      const l = (state.loans || []).find(x => x.id === id); if (!l) return;
      l.paidMonths = Math.min(l.months, (l.paidMonths || 0) + 1);
      if (l.paidMonths >= l.months) l.status = 'مسدد';
      saveState(); showToast('تم تسجيل سداد قسط السلفة'); renderLoansAssets();
    };


    window.openAddPenaltyModal = function() {
      const body = `
        <form id="add-pen-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div><label class="block font-bold mb-1">نوع الجزاء (بالأيام)</label><select name="days" class="w-full px-3 py-2 rounded-xl border bg-white"><option value="0.25">خصم ربع يوم</option><option value="0.5">خصم نصف يوم</option><option value="1">خصم يوم</option><option value="2">خصم يومين</option><option value="3">خصم 3 أيام</option><option value="5">خصم 5 أيام</option></select></div>
          <div><label class="block font-bold mb-1">تاريخ المخالفة</label><input type="date" name="date" value="2026-11-27" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">وصف المخالفة</label><input required name="violation" placeholder="مثال: غياب بدون إذن مسبق (NCNS)" class="w-full px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      openModal('تسجيل جزاء (يُخصم تلقائيًا من الراتب)', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitPenalty()" class="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">اعتماد الخصم</button>`);
    };

    window.submitPenalty = function() {
      const f = document.getElementById('add-pen-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      const emp = state.employees.find(e => e.id === Number(fd.get('empId')));
      const days = Number(fd.get('days')) || 0.5;
      const amt = emp ? Math.round(((emp.grossSalary / 30) * days) * 100) / 100 : 0;
      if (!Array.isArray(state.penalties)) state.penalties = [];
      state.penalties.unshift({ id: Date.now(), empId: Number(fd.get('empId')), date: fd.get('date'), violation: fd.get('violation'), daysDeducted: days, amount: amt, status: 'مفعّل على الراتب' });
      saveState(); closeModal(); showToast(`تم تسجيل الجزاء وخصم ${formatEGP(amt)} تلقائيًا من راتب الشهر`, 'warning'); renderApp();
    };

    window.togglePenaltyStatus = function(id) {
      const p = (state.penalties || []).find(x => x.id === id); if (!p) return;
      p.status = p.status === 'مفعّل على الراتب' ? 'تمت التسوية/مُلغى' : 'مفعّل على الراتب';
      saveState(); renderApp();
    };


    window.openAddAssetModal = function() {
      const body = `
        <form id="add-asset-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div><label class="block font-bold mb-1">اسم العهدة</label><input required name="name" placeholder="مثال: لابتوب Dell XPS" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الرقم التسلسلي</label><input required name="serial" value="ZAGH-AST-09" class="w-full px-3 py-2 rounded-xl border font-mono" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الفئة</label><select name="category" class="w-full px-3 py-2 rounded-xl border bg-white"><option>أجهزة إلكترونية</option><option>خطوط واتصالات</option><option>صلاحيات رقمية</option><option>مفاتيح ومعدات</option></select></div>
        </form>
      `;
      openModal('تسليم عهدة جديدة', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitAsset()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">تسجيل العهدة</button>`);
    };

    window.submitAsset = function() {
      const f = document.getElementById('add-asset-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!Array.isArray(state.assets)) state.assets = [];
      state.assets.unshift({ id: Date.now(), empId: Number(fd.get('empId')), name: fd.get('name'), serial: fd.get('serial'), category: fd.get('category'), assignedDate: '2026-11-27', status: 'مسلّمة للموظف' });
      saveState(); closeModal(); showToast('تم تسجيل العهدة وربطها بسجل إخلاء الطرف'); renderLoansAssets();
    };

    window.toggleAssetStatus = function(id) {
      const a = (state.assets || []).find(x => x.id === id); if (!a) return;
      a.status = a.status === 'مسلّمة للموظف' ? 'تم الاسترداد' : 'مسلّمة للموظف';
      saveState(); showToast('تم تحديث حالة العهدة'); renderLoansAssets();
    };

