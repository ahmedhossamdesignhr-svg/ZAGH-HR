// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, formatEGP, logAudit, openModal, showToast } from '../core/helpers.js';
import { getEmpAutoAdditions } from '../core/payrollEngine.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 11: EXPENSES, SHIFT ROSTER & HOLIDAYS, 360° APPRAISAL + AUTO PIP
    // -------------------------------------------------------------------------
    export function renderExpensesRoster() {
      const sub = state.stratSubTab || 'expenses';
      let subHtml = '';

      if (sub === 'expenses') {
        const approvedSum = (state.expenses || []).filter(x => x.status === 'معتمد').reduce((a, b) => a + b.amount, 0);
        subHtml = `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">إدارة المأموريات واسترداد المصروفات (مرتبطة بالراتب تلقائيًا)</h3>
                <p class="text-slate-500">إجمالي المصروفات المعتمدة المضافة لرواتب الشهر: <strong class="text-emerald-700">${formatEGP(approvedSum)}</strong></p>
              </div>
              <button type="button" onclick="window.openAddExpenseModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold">+ تقديم مصروف / مأمورية</button>
            </div>
            <div class="space-y-2.5">
              ${(state.expenses || []).map(x => {
                const emp = state.employees.find(e => e.id === x.empId);
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div class="font-bold text-slate-900">${emp ? emp.name : 'موظف'} — ${x.title}</div>
                      <div class="text-[11px] text-slate-500">${x.category} • ${x.date} • القيمة: <strong class="text-indigo-700 tabular-nums">${formatEGP(x.amount)}</strong> ${x.receiptImg ? `<button type="button" onclick="window.viewExpenseReceipt(${x.id})" class="mr-2 text-cyan-700 font-bold underline">🧾 عرض الفاتورة</button>` : ''}</div>
                    </div>
                    <div class="flex items-center gap-2">
                      ${x.status === 'معلق' ? `
                        <button type="button" onclick="window.handleExpense(${x.id}, 'معتمد')" class="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold">اعتماد وإضافة للراتب</button>
                        <button type="button" onclick="window.handleExpense(${x.id}, 'مرفوض')" class="px-3 py-1 rounded-lg bg-rose-100 text-rose-700 font-bold">رفض</button>
                      ` : `<span class="px-2.5 py-1 rounded-full font-bold ${x.status === 'معتمد' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${x.status}</span>`}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else if (sub === 'roster') {
        const shiftOpts = ['صباحي', 'مسائي', 'ليلي', 'مأمورية', 'راحة'];
        subHtml = `
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 text-xs">
            <div class="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">جدول الورديات الأسبوعي وحساب بدل الليلي والعطلات (×2) تلقائيًا</h3>
                <p class="text-slate-500">تُضاف بدلات العطلات الرسمية (×2) والسهر الليلي تلقائيًا إلى راتب الموظف في كشف الرواتب</p>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-right">
                  <thead class="bg-slate-50 border-b font-bold text-slate-600">
                    <tr><th class="px-2 py-2.5">الموظف</th><th class="px-2 py-2.5">الأحد</th><th class="px-2 py-2.5">الاثنين</th><th class="px-2 py-2.5">الثلاثاء</th><th class="px-2 py-2.5">أيام عطلة (×2)</th><th class="px-2 py-2.5">بدل محسوب</th></tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 tabular-nums">
                    ${state.employees.map(e => {
                      const r = (state.roster || []).find(x => x.empId === e.id) || { empId: e.id, sun: 'صباحي', mon: 'صباحي', tue: 'صباحي', holidayDays: 0, nightShifts: 0 };
                      const add = getEmpAutoAdditions(e.id, e.grossSalary);
                      return `
                        <tr>
                          <td class="px-2 py-2 font-bold">${e.name}</td>
                          ${['sun', 'mon', 'tue'].map(d => `
                            <td class="px-2 py-2">
                              <select onchange="window.updateRosterCell(${e.id}, '${d}', this.value)" class="px-1.5 py-1 rounded-lg border bg-white text-[11px]">
                                ${shiftOpts.map(o => `<option ${r[d] === o ? 'selected' : ''}>${o}</option>`).join('')}
                              </select>
                            </td>
                          `).join('')}
                          <td class="px-2 py-2"><input type="number" min="0" max="10" value="${r.holidayDays || 0}" onchange="window.updateRosterCell(${e.id}, 'holidayDays', Number(this.value))" class="w-14 px-2 py-1 rounded-lg border text-center font-bold" /></td>
                          <td class="px-2 py-2 font-extrabold text-emerald-700">+${formatEGP(add.holidayAdd + add.nightAdd)}</td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 class="font-bold text-slate-900 text-sm">تقويم العطلات الرسمية المصرية (2027)</h3>
              <div class="space-y-2">
                ${(state.egyptHolidays || []).map(h => `
                  <div class="p-2.5 rounded-xl bg-slate-50 border flex justify-between items-center">
                    <span class="font-bold text-slate-800">${h.name}</span>
                    <span class="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[11px]">${h.date}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      } else {
        const d = state.eval360Draft || { empId: 5, managerScore: 64, peerScore: 68, selfScore: 72 };
        const final360 = Math.round((d.managerScore * 0.5) + (d.peerScore * 0.3) + (d.selfScore * 0.2));
        const needsPIP = final360 < 70;
        subHtml = `
          <div class="grid grid-cols-1 xl:grid-cols-2 gap-6 text-xs">
            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 class="font-bold text-slate-900 text-sm">التقييم 360° (المدير 50% + الزملاء 30% + ذاتي 20%)</h3>
              <div>
                <label class="block font-bold mb-1">اختر الموظف</label>
                <select onchange="window.updateEval360('empId', Number(this.value))" class="w-full px-3 py-2 rounded-xl border bg-white">
                  ${state.employees.map(e => `<option value="${e.id}" ${d.empId === e.id ? 'selected' : ''}>${e.name} — ${e.title}</option>`).join('')}
                </select>
              </div>
              <div><div class="flex justify-between font-bold"><span>تقييم المدير المباشر (50%)</span><span>${d.managerScore}%</span></div><input type="range" min="0" max="100" value="${d.managerScore}" oninput="window.updateEval360('managerScore', Number(this.value))" class="w-full accent-indigo-600" /></div>
              <div><div class="flex justify-between font-bold"><span>تقييم الزملاء (30%)</span><span>${d.peerScore}%</span></div><input type="range" min="0" max="100" value="${d.peerScore}" oninput="window.updateEval360('peerScore', Number(this.value))" class="w-full accent-cyan-600" /></div>
              <div><div class="flex justify-between font-bold"><span>التقييم الذاتي (20%)</span><span>${d.selfScore}%</span></div><input type="range" min="0" max="100" value="${d.selfScore}" oninput="window.updateEval360('selfScore', Number(this.value))" class="w-full accent-emerald-600" /></div>
              <div class="p-3.5 rounded-xl border ${needsPIP ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'} flex items-center justify-between">
                <div>
                  <div class="font-extrabold text-sm">النتيجة 360°: ${final360}%</div>
                  <div class="text-[11px]">${needsPIP ? '⚠️ أقل من 70% — سيتم فتح خطة تحسين أداء (PIP 30-60-90) تلقائيًا' : '✓ أداء جيد — لا يتطلب خطة PIP'}</div>
                </div>
                <button type="button" onclick="window.saveEval360()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold">اعتماد 360°</button>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 class="font-bold text-slate-900 text-sm">خطط تحسين الأداء النشطة (PIP 30-60-90 يومًا)</h3>
              <div class="space-y-3">
                ${(state.pips || []).map(p => {
                  const emp = state.employees.find(e => e.id === p.empId);
                  return `
                    <div class="p-3.5 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2">
                      <div class="flex justify-between font-bold">
                        <span class="text-slate-900">${emp ? emp.name : 'موظف'} (تقييم ${p.score}%)</span>
                        <span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[10px]">${p.status}</span>
                      </div>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" ${p.done30 ? 'checked' : ''} onchange="window.togglePipStep(${p.id},'done30')" class="accent-indigo-600" /><span><strong>اليوم 30:</strong> ${p.goal30}</span></label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" ${p.done60 ? 'checked' : ''} onchange="window.togglePipStep(${p.id},'done60')" class="accent-indigo-600" /><span><strong>اليوم 60:</strong> ${p.goal60}</span></label>
                      <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" ${p.done90 ? 'checked' : ''} onchange="window.togglePipStep(${p.id},'done90')" class="accent-indigo-600" /><span><strong>اليوم 90:</strong> ${p.goal90}</span></label>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }

      document.getElementById('view-container').innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs">
            <button type="button" onclick="window.setStratSubTab('expenses')" class="px-4 py-2 rounded-xl font-bold ${sub === 'expenses' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">المأموريات والمصروفات</button>
            <button type="button" onclick="window.setStratSubTab('roster')" class="px-4 py-2 rounded-xl font-bold ${sub === 'roster' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">الورديات والعطلات الرسمية</button>
            <button type="button" onclick="window.setStratSubTab('eval360')" class="px-4 py-2 rounded-xl font-bold ${sub === 'eval360' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">التقييم 360° وخطط PIP</button>
          </div>
          ${subHtml}
        </div>
      `;
    }


    window.setStratSubTab = function(t) { state.stratSubTab = t; saveState(); renderExpensesRoster(); };


    export let tempReceiptDataUrl = '';

    window.handleReceiptFile = function(ev) {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = e => { tempReceiptDataUrl = e.target.result; showToast('تم إرفاق صورة الفاتورة'); };
      r.readAsDataURL(f);
    };

    window.openAddExpenseModal = function() {
      tempReceiptDataUrl = '';
      const body = `
        <form id="add-exp-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">بيان المأمورية / المصروف</label><input required name="title" placeholder="مثال: انتقالات زيارة عميل" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الفئة</label><select name="category" class="w-full px-3 py-2 rounded-xl border bg-white"><option>مأموريات وانتقالات</option><option>أدوات وبرمجيات</option><option>ضيافة عملاء</option></select></div>
          <div><label class="block font-bold mb-1">المبلغ (ج.م)</label><input required type="number" min="1" name="amount" value="500" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">إرفاق صورة الفاتورة (اختياري)</label><input type="file" accept="image/*" onchange="window.handleReceiptFile(event)" class="w-full text-xs" /></div>
        </form>
      `;
      openModal('تقديم طلب مصروف / مأمورية', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitExpense()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إرسال للاعتماد</button>`);
    };

    window.submitExpense = function() {
      const f = document.getElementById('add-exp-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!Array.isArray(state.expenses)) state.expenses = [];
      state.expenses.unshift({ id: Date.now(), empId: Number(fd.get('empId')), title: fd.get('title'), category: fd.get('category'), amount: Number(fd.get('amount')) || 0, date: '2026-11-28', receiptImg: tempReceiptDataUrl, status: 'معلق' });
      saveState(); closeModal(); showToast('تم تسجيل المصروف للمراجعة'); renderExpensesRoster();
    };

    window.handleExpense = function(id, st) {
      const x = (state.expenses || []).find(i => i.id === id); if (!x) return;
      x.status = st;
      const emp = state.employees.find(e => e.id === x.empId);
      logAudit('اعتماد مصروف/مأمورية', emp ? emp.name : 'موظف', `${x.title} (${formatEGP(x.amount)}) ← ${st}`, 'متوسط');
      saveState(); showToast(st === 'معتمد' ? 'تم اعتماد المصروف وإضافته لراتب الشهر تلقائيًا' : 'تم رفض المصروف'); renderExpensesRoster();
    };

    window.viewExpenseReceipt = function(id) {
      const x = (state.expenses || []).find(i => i.id === id); if (!x || !x.receiptImg) return;
      openModal('صورة الفاتورة المرفقة', `<img src="${x.receiptImg}" alt="Receipt" class="mx-auto rounded-xl max-h-96 max-w-full" />`, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">إغلاق</button>`);
    };


    window.updateRosterCell = function(empId, field, val) {
      if (!Array.isArray(state.roster)) state.roster = [];
      let r = state.roster.find(x => x.empId === empId);
      if (!r) { r = { empId, sun: 'صباحي', mon: 'صباحي', tue: 'صباحي', wed: 'صباحي', thu: 'صباحي', holidayDays: 0, nightShifts: 0 }; state.roster.push(r); }
      r[field] = val;
      r.nightShifts = ['sun', 'mon', 'tue'].filter(d => r[d] === 'ليلي').length;
      saveState(); renderExpensesRoster();
    };


    window.updateEval360 = function(k, v) {
      if (!state.eval360Draft) state.eval360Draft = { empId: 5, managerScore: 64, peerScore: 68, selfScore: 72 };
      state.eval360Draft[k] = v; saveState(); renderExpensesRoster();
    };

    window.saveEval360 = function() {
      const d = state.eval360Draft;
      const score = Math.round((d.managerScore * 0.5) + (d.peerScore * 0.3) + (d.selfScore * 0.2));
      const emp = state.employees.find(e => e.id === d.empId);
      if (emp) emp.perfScore = score;
      if (score < 70) {
        if (!Array.isArray(state.pips)) state.pips = [];
        state.pips.unshift({ id: Date.now(), empId: d.empId, score, startDate: '2026-11-28', goal30: 'تحقيق مؤشرات الالتزام وجودة التسليم (30 يومًا)', goal60: 'رفع الإنتاجية وتحقيق 75% من الـ KPIs (60 يومًا)', goal90: 'اجتياز التقييم النهائي بنسبة 80% فأكثر (90 يومًا)', done30: false, done60: false, done90: false, status: 'مفتوحة تلقائيًا' });
        logAudit('فتح خطة PIP تلقائيًا', emp ? emp.name : 'موظف', `نتيجة تقييم 360° هي ${score}% (أقل من 70%)`, 'عالي');
        showToast(`تم حفظ التقييم (${score}%) وفتح خطة تحسين أداء PIP تلقائيًا`, 'warning');
      } else {
        logAudit('اعتماد تقييم 360°', emp ? emp.name : 'موظف', `النتيجة النهائية: ${score}%`, 'عادي');
        showToast(`تم اعتماد التقييم 360° (${score}%) بنجاح`);
      }
      saveState(); renderExpensesRoster();
    };

    window.togglePipStep = function(pipId, stepKey) {
      const p = (state.pips || []).find(x => x.id === pipId); if (!p) return;
      p[stepKey] = !p[stepKey];
      if (p.done30 && p.done60 && p.done90) p.status = 'مكتملة بنجاح';
      saveState(); renderExpensesRoster();
    };

