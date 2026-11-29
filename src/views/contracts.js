// Auto-migrated from the original monolithic index.html <script> block.
import { DOC_ITEMS } from '../core/constants.js';
import { closeModal, formatEGP, hasPerm, openModal, showToast } from '../core/helpers.js';
import { daysUntil } from '../core/payrollEngine.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 3: CONTRACTS & DOCUMENTS MANAGEMENT VAULT
    // -------------------------------------------------------------------------
    export function renderContracts() {
      const selEmp = state.employees.find(e => e.id === Number(state.selectedContractEmpId)) || state.employees[0];
      const contractText = selEmp ? `عقد عمل فردي (محرر من 4 نسخ طبقًا لقانون العمل رقم 14 لسنة 2025)\nالتاريخ: 2026-11-27\n\nالطرف الأول (صاحب العمل): الشركة / الإدارة التنفيذية\nالطرف الثاني (العامل): ${selEmp.name} — كود وظيفي: ${selEmp.code}\n\nالبند الأول: يعين الطرف الثاني في وظيفة (${selEmp.title}) بقسم (${selEmp.dept}) بنظام (${selEmp.workMode}).\nالبند الثاني: نوع العقد (${selEmp.contractType}) ويبدأ من ${selEmp.hireDate} وينتهي في ${selEmp.contractEnd}، ويخضع لفترة اختبار قانونية مدتها 90 يومًا.\nالبند الثالث: يتقاضى الطرف الثاني أجرًا شهريًا إجماليًا قدره ${formatEGP(selEmp.grossSalary)}، وأجر اشتراك تأميني ${formatEGP(selEmp.insWage)} وتُخصم اشتراكات التأمينات (11%) وضريبة كسب العمل طبقًا للقانون.\nالبند الرابع: تحرر هذا العقد من أربع نسخ بيد كل طرف نسخة، ونسخة لمكتب التأمينات الاجتماعية، ونسخة لمكتب العمل المختص.\n\nتوقيع الطرف الأول: .......................    توقيع الطرف الثاني: .......................` : '';

      document.getElementById('view-container').innerHTML = `
        <div class="space-y-6">
          <!-- Contracts Tracker Table -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">سجل العقود ومواعيد التجديد والانتهاء</h3>
                <p class="text-xs text-slate-500">تنبيه تلقائي قبل انتهاء أي عقد بـ 45 يومًا مع متابعة مسوغات التعيين التسعة</p>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-right text-xs">
                <thead class="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                  <tr>
                    <th class="px-4 py-3">الموظف</th>
                    <th class="px-4 py-3">نوع العقد</th>
                    <th class="px-4 py-3">البداية ← الانتهاء</th>
                    <th class="px-4 py-3">المتبقي</th>
                    <th class="px-4 py-3">اكتمال المستندات</th>
                    <th class="px-4 py-3 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 tabular-nums">
                  ${state.employees.map(e => {
                    const left = daysUntil(e.contractEnd);
                    const pct = Math.round((e.docs.length / DOC_ITEMS.length) * 100);
                    return `
                      <tr class="hover:bg-slate-50">
                        <td class="px-4 py-3 font-bold text-slate-900">${e.name}<div class="text-[10px] text-slate-400">${e.title}</div></td>
                        <td class="px-4 py-3">${e.contractType}</td>
                        <td class="px-4 py-3 text-slate-600">${e.hireDate} ← <strong>${e.contractEnd}</strong></td>
                        <td class="px-4 py-3">
                          <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            left < 0 ? 'bg-rose-100 text-rose-800' :
                            left <= 45 ? 'bg-amber-100 text-amber-800' :
                            'bg-emerald-50 text-emerald-700'
                          }">${left < 0 ? 'منتهي' : left + ' يوم'}</span>
                        </td>
                        <td class="px-4 py-3">
                          <div class="flex items-center gap-2">
                            <div class="w-16 h-2 rounded-full bg-slate-100 overflow-hidden"><div class="h-full ${pct === 100 ? 'bg-emerald-500' : 'bg-amber-500'}" style="width:${pct}%"></div></div>
                            <span class="font-bold">${e.docs.length}/${DOC_ITEMS.length}</span>
                          </div>
                        </td>
                        <td class="px-4 py-3 text-center">
                          <div class="inline-flex gap-1.5">
                            ${hasPerm('canEditEmp') ? `<button type="button" onclick="window.openRenewContractModal(${e.id})" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold">تجديد العقد</button>` : ''}
                            <button type="button" onclick="window.openDocsVault(${e.id})" class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold">خزنة المستندات</button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Printable Arabic Contract Generator -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="font-bold text-slate-900 text-sm">مولد عقد العمل العربي الرسمي (4 نسخ — قانون 14/2025)</h3>
              <div class="flex items-center gap-2">
                <select onchange="window.selectContractEmp(Number(this.value))" class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs bg-white">
                  ${state.employees.map(e => `<option value="${e.id}" ${Number(state.selectedContractEmpId) === e.id ? 'selected' : ''}>${e.name}</option>`).join('')}
                </select>
                <button type="button" onclick="window.copyContractText()" class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-bold">نسخ العقد</button>
                <button type="button" onclick="window.print()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">طباعة</button>
              </div>
            </div>
            <textarea id="contract-textarea" rows="10" class="print-only-area w-full p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs leading-relaxed text-slate-800">${contractText}</textarea>
            <div class="print-only-area flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <div class="font-bold text-slate-800">التوقيع الإلكتروني للموظف (E-Signature):</div>
                ${selEmp && state.signatures && state.signatures['contract_' + selEmp.id]
                  ? `<img src="${state.signatures['contract_' + selEmp.id].img}" alt="Employee Signature" class="h-14 mt-1 bg-white rounded-lg border p-1" /><div class="text-[10px] text-emerald-700 font-bold">موقّع إلكترونيًا بتاريخ ${state.signatures['contract_' + selEmp.id].date}</div>`
                  : '<div class="text-slate-400 mt-1">لم يتم التوقيع الإلكتروني بعد</div>'}
              </div>
              ${selEmp ? `<button type="button" onclick="window.openESignModal('contract', ${selEmp.id})" class="no-print px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">✍️ توقيع العقد إلكترونيًا</button>` : ''}
            </div>
          </div>
        </div>
      `;
    }


    window.openDocsVault = function(empId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      const body = `
        <div class="text-xs space-y-3">
          <div class="p-3 rounded-xl bg-slate-50 border"><strong>${e.name}</strong> (${e.code}) — العقد ينتهي في <strong>${e.contractEnd}</strong></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            ${DOC_ITEMS.map(d => `
              <label class="flex items-center gap-2 p-2 rounded-lg border cursor-pointer hover:bg-slate-50">
                <input type="checkbox" ${e.docs.includes(d.id) ? 'checked' : ''} onchange="window.toggleDoc(${e.id}, '${d.id}')" class="accent-indigo-600" />
                <span>${d.label}</span>
              </label>
            `).join('')}
          </div>
        </div>
      `;
      openModal(`خزنة المستندات — ${e.name}`, body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">إغلاق</button>`);
    };


    window.toggleDoc = function(empId, docId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      if (e.docs.includes(docId)) e.docs = e.docs.filter(x => x !== docId);
      else e.docs.push(docId);
      saveState(); renderApp();
    };


    window.openRenewContractModal = function(empId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      const body = `
        <form id="renew-contract-form" class="grid grid-cols-1 gap-3 text-xs">
          <div><label class="block font-bold mb-1">نوع العقد</label><select name="contractType" class="w-full px-3 py-2 rounded-xl border bg-white"><option>محدد المدة (سنوي)</option><option>غير محدد المدة</option><option>دوام جزئي</option></select></div>
          <div><label class="block font-bold mb-1">تاريخ الانتهاء الجديد</label><input required type="date" name="contractEnd" value="2027-12-31" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الراتب الجديد (ج.م)</label><input required type="number" name="grossSalary" value="${e.grossSalary}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
        </form>
      `;
      openModal(`تجديد عقد — ${e.name}`, body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitRenewContract(${e.id})" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">اعتماد التجديد</button>`);
    };


    window.submitRenewContract = function(empId) {
      const f = document.getElementById('renew-contract-form');
      if (!f.reportValidity()) return;
      const e = state.employees.find(x => x.id === empId);
      const fd = new FormData(f);
      e.contractType = fd.get('contractType');
      e.contractEnd = fd.get('contractEnd');
      e.grossSalary = Number(fd.get('grossSalary')) || e.grossSalary;
      e.status = 'نشط';
      saveState(); closeModal(); showToast(`تم تجديد عقد ${e.name} بنجاح`); renderApp();
    };


    window.selectContractEmp = function(id) { state.selectedContractEmpId = id; saveState(); renderContracts(); };

    window.copyContractText = function() {
      const ta = document.getElementById('contract-textarea');
      if (!ta) return;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(() => showToast('تم نسخ نص العقد'));
      else { ta.select(); document.execCommand('copy'); showToast('تم نسخ نص العقد'); }
    };

