// Auto-migrated from the original monolithic index.html <script> block.
import { SALARY_GRADES } from '../core/constants.js';
import { calcFullPayroll, getEmpPayroll } from '../core/payrollEngine.js';
import { closeModal, formatEGP, hasPerm, logAudit, openModal, showToast } from '../core/helpers.js';
import { getSyncUrl, saveState, state } from '../core/state.js';
import { renderApp } from '../app.js';


    // -------------------------------------------------------------------------
    // MODULE 4: TAXABLE SALARY SCALE & PAYROLL ENGINE (LAW 7/2024 + INS 2026)
    // -------------------------------------------------------------------------
    export function renderPayroll() {
      const sim = calcFullPayroll(state.simGross, state.simInsWage, 0, 0);
      const totals = state.employees.reduce((acc, e) => {
        const p = getEmpPayroll(e);
        acc.gross += p.totalGross;
        acc.empIns += p.empIns;
        acc.tax += p.monthlyTax;
        acc.net += p.net;
        acc.ctc += p.ctc;
        return acc;
      }, { gross: 0, empIns: 0, tax: 0, net: 0, ctc: 0 });

      document.getElementById('view-container').innerHTML = `
        <!-- Interactive Tax & Net Salary Simulator -->
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">حاسبة سلم الرواتب الضريبي (قانون 7 لسنة 2024 + تأمينات 2026)</h3>
              <p class="text-xs text-slate-500">إعفاء شخصي 20,000 ج.م/سنة + شرائح الأعمدة الستة مع قاعدة سقوط الشرائح</p>
            </div>
            <div class="flex flex-wrap items-center gap-3 text-xs">
              <div>
                <label class="block text-slate-500 font-bold mb-0.5">الراتب الشهري الإجمالي</label>
                <input type="number" min="0" value="${state.simGross}" oninput="window.updateSim('simGross', this.value)" class="w-36 px-3 py-1.5 rounded-xl border border-slate-300 font-bold tabular-nums" />
              </div>
              <div>
                <label class="block text-slate-500 font-bold mb-0.5">الأجر التأميني (2,700–16,700)</label>
                <input type="number" min="2700" max="16700" value="${state.simInsWage}" oninput="window.updateSim('simInsWage', this.value)" class="w-36 px-3 py-1.5 rounded-xl border border-slate-300 font-bold tabular-nums" />
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs tabular-nums">
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">تأمين العامل (11%)</div><div class="font-extrabold text-rose-900 mt-1">${formatEGP(sim.empIns)}</div></div>
            <div class="p-3 rounded-xl bg-violet-50 border border-violet-200"><div class="text-violet-700">ضريبة كسب العمل/شهر</div><div class="font-extrabold text-violet-900 mt-1">${formatEGP(sim.monthlyTax)} <span class="text-[10px]">(${sim.effectiveTaxRate}%)</span></div></div>
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700">صافي الراتب (Net)</div><div class="font-extrabold text-emerald-900 mt-1">${formatEGP(sim.net)}</div></div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-700">حصة الشركة (18.75%)</div><div class="font-extrabold text-amber-900 mt-1">${formatEGP(sim.coIns)}</div></div>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700">التكلفة الفعلية (CTC)</div><div class="font-extrabold text-indigo-900 mt-1">${formatEGP(sim.ctc)}</div></div>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div class="flex flex-wrap justify-between gap-2 font-bold text-slate-800 mb-2">
              <span>تفصيل الشرائح الضريبية المطبقة — ${sim.taxInfo.columnLabel}</span>
              <span>الوعاء الضريبي السنوي: ${formatEGP(sim.taxInfo.taxableAnnual || 0)} • الضريبة السنوية: ${formatEGP(sim.taxInfo.annualTax)}</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-2 tabular-nums">
              ${sim.taxInfo.breakdown.length ? sim.taxInfo.breakdown.map(b => `
                <div class="p-2 rounded-lg bg-white border border-slate-200">
                  <div class="text-[10px] text-slate-500">${b.label}</div>
                  <div class="font-extrabold text-indigo-700">${b.rate}</div>
                  <div class="text-[11px] font-semibold">ضريبة: ${formatEGP(b.tax)}</div>
                </div>
              `).join('') : '<div class="text-emerald-700 font-bold">معفى بالكامل من ضريبة المرتبات (تحت حد الإعفاء 60,000 ج.م سنويًا)</div>'}
            </div>
          </div>
        </div>

        <!-- Taxable Salary Grading Scale (G1-G6) -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="p-4 border-b border-slate-200">
            <h3 class="font-bold text-slate-900 text-sm">سلم الدرجات والرواتب الضريبي المعتمد (G1 – G6)</h3>
            <p class="text-xs text-slate-500">محسوب تلقائيًا على متوسط كل درجة شاملة التأمينات والضريبة والتكلفة الفعلية</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs tabular-nums">
              <thead class="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                <tr>
                  <th class="px-4 py-3">الدرجة / المستوى</th>
                  <th class="px-4 py-3">الخبرة</th>
                  <th class="px-4 py-3">النطاق (أدنى – أقصى)</th>
                  <th class="px-4 py-3">متوسط الإجمالي</th>
                  <th class="px-4 py-3">الضريبة الشهرية</th>
                  <th class="px-4 py-3">صافي الراتب</th>
                  <th class="px-4 py-3">تكلفة الشركة CTC</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${SALARY_GRADES.map(g => {
                  const p = calcFullPayroll(g.mid, g.mid);
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-4 py-3 font-bold text-indigo-700">${g.grade} — <span class="text-slate-900">${g.title}</span></td>
                      <td class="px-4 py-3 text-slate-600">${g.exp}</td>
                      <td class="px-4 py-3">${formatEGP(g.min)} – ${formatEGP(g.max)}</td>
                      <td class="px-4 py-3 font-bold">${formatEGP(g.mid)}</td>
                      <td class="px-4 py-3 text-violet-700 font-bold">${formatEGP(p.monthlyTax)}</td>
                      <td class="px-4 py-3 text-emerald-700 font-extrabold">${formatEGP(p.net)}</td>
                      <td class="px-4 py-3 text-slate-900 font-bold">${formatEGP(p.ctc)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Monthly Payroll Sheet -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <h3 class="font-bold text-slate-900 text-sm">كشف الرواتب الشهري الضريبي (نوفمبر 2026)</h3>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="window.openReportsCenter('report','monthly')" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">تقرير (أسبوعي/شهري/ربع سنوي)</button>
              <button type="button" onclick="window.openReportsCenter('payslip','monthly')" class="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">استخراج Payslip</button>
              <button type="button" onclick="window.bulkDispatchPayslips()" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">إرسال كل القسائم (Bulk MailApp)</button>
              <button type="button" onclick="window.exportBankTransferCSV()" class="px-3 py-1.5 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold">شيت البنك</button>
              <button type="button" onclick="window.exportTaxAnnualCSV()" class="px-3 py-1.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-bold">تسوية ضرائب (6)</button>
              <button type="button" onclick="window.exportFormS2CSV()" class="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold">استمارة س2 تأمينات</button>
              <button type="button" onclick="window.exportPayrollCSV()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">تصدير CSV</button>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs tabular-nums">
              <thead class="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                <tr>
                  <th class="px-3 py-3">الموظف</th>
                  <th class="px-3 py-3">الإجمالي + حوافز</th>
                  <th class="px-3 py-3">تأمين عامل 11%</th>
                  <th class="px-3 py-3">ضريبة كسب العمل</th>
                  <th class="px-3 py-3">الصافي للموظف</th>
                  <th class="px-3 py-3">تكلفة الشركة CTC</th>
                  <th class="px-3 py-3 text-center">قسيمة</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${state.employees.map(e => {
                  const p = getEmpPayroll(e);
                  return `
                    <tr class="hover:bg-slate-50">
                      <td class="px-3 py-3 font-bold text-slate-900">${e.name} <span class="text-[10px] text-indigo-600">(${e.grade})</span></td>
                      <td class="px-3 py-3">${formatEGP(p.totalGross)}</td>
                      <td class="px-3 py-3 text-rose-600">-${formatEGP(p.empIns)}</td>
                      <td class="px-3 py-3 text-violet-700 font-bold">-${formatEGP(p.monthlyTax)}</td>
                      <td class="px-3 py-3 font-extrabold text-emerald-700">${formatEGP(p.net)}</td>
                      <td class="px-3 py-3 font-bold text-indigo-700">${formatEGP(p.ctc)}</td>
                      <td class="px-3 py-3 text-center">
                        <div class="inline-flex gap-1">
                          <button type="button" onclick="window.openTaxInsMovement(${e.id})" class="px-2 py-1 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 font-bold">حركة الضرائب</button>
                          ${hasPerm('canEditEmp') ? `<button type="button" onclick="window.openEditEmpModal(${e.id})" class="px-2 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold">تعديل</button>` : ''}
                          <button type="button" onclick="window.openPayslip(${e.id})" class="px-2 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold">قسيمة</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
              <tfoot class="bg-slate-900 text-white font-bold">
                <tr>
                  <td class="px-3 py-3">الإجمالي العام</td>
                  <td class="px-3 py-3">${formatEGP(totals.gross)}</td>
                  <td class="px-3 py-3">${formatEGP(totals.empIns)}</td>
                  <td class="px-3 py-3 text-violet-300">${formatEGP(totals.tax)}</td>
                  <td class="px-3 py-3 text-emerald-400">${formatEGP(totals.net)}</td>
                  <td class="px-3 py-3 text-indigo-300">${formatEGP(totals.ctc)}</td>
                  <td class="px-3 py-3"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      `;
    }


    // Bulk Payslip Dispatch (MailApp + Audit Trail)
    window.sendSinglePayslipEmail = async function(empId) {
      const e = state.employees.find(x => x.id === empId); if (!e) return;
      const p = getEmpPayroll(e);
      const subj = `قسيمة راتب نوفمبر 2026 — ${e.name} (ZAGH HR)`;
      const bodyTxt = `مرحبًا ${e.name}،\nمرفق ملخص قسيمة راتبك لشهر نوفمبر 2026:\n• الإجمالي + حوافز: ${formatEGP(p.totalGross)}\n• تأمينات اجتماعية (11%): -${formatEGP(p.empIns)}\n• ضريبة كسب العمل (7/2024): -${formatEGP(p.monthlyTax)}\n• سلف وجزاءات وخصومات: -${formatEGP(p.deduction)}\n• صافي الراتب المستحق: ${formatEGP(p.net)}\nمع تحيات إدارة الموارد البشرية — ZAGH HR`;
      const url = getSyncUrl();
      if (url && url.startsWith('https://')) {
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'sendEmail', to: e.email, subject: subj, body: bodyTxt }) }).catch(() => {});
      }
      state.emailLog.unshift({ id: Date.now(), date: '2026-11-28 ' + new Date().toTimeString().slice(0, 5), to: e.email, subject: subj, channel: url ? 'MailApp' : 'سجل بريد', status: 'تم الإرسال' });
      logAudit('إرسال قسيمة راتب', e.name, `إرسال قسيمة نوفمبر 2026 إلى ${e.email}`, 'عادي');
      saveState(); showToast(`تم إرسال قسيمة الراتب إلى ${e.email}`);
    };


    window.bulkDispatchPayslips = function() {
      const url = getSyncUrl();
      const ts = '2026-11-28 ' + new Date().toTimeString().slice(0, 5);
      state.employees.forEach(e => {
        const p = getEmpPayroll(e);
        const subj = `قسيمة راتب نوفمبر 2026 — ${e.name} (ZAGH HR)`;
        const bodyTxt = `مرحبًا ${e.name}، صافي راتبك المستحق لشهر نوفمبر 2026 هو ${formatEGP(p.net)} بعد خصم التأمينات (${formatEGP(p.empIns)}) والضريبة (${formatEGP(p.monthlyTax)}).`;
        if (url && url.startsWith('https://')) {
          fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'sendEmail', to: e.email, subject: subj, body: bodyTxt }) }).catch(() => {});
        }
        state.emailLog.unshift({ id: Date.now() + e.id, date: ts, to: e.email, subject: subj, channel: url ? 'Bulk MailApp' : 'حزمة بريد مجهزة', status: 'تم الإرسال' });
      });
      logAudit('إرسال قسائم الرواتب (Bulk)', `${state.employees.length} موظفين`, 'تم إرسال قسائم راتب نوفمبر 2026 لجميع الموظفين بالبريد', 'عالي');
      saveState();
      showToast(`تم إرسال ${state.employees.length} قسيمة راتب وتوثيقها في سجل البريد والتدقيق`);
      renderApp();
    };


    window.updateSim = function(k, v) { state[k] = Number(v) || 0; saveState(); renderPayroll(); };


    window.openPayslip = function(empId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      const p = getEmpPayroll(e);
      const body = `
        <div class="print-only-area p-5 rounded-xl border border-slate-200 space-y-2.5 text-xs tabular-nums">
          <div class="flex justify-between border-b pb-2">
            <div><strong class="text-sm">قسيمة راتب ضريبية — نوفمبر 2026</strong><div class="text-slate-500">${e.name} (${e.code})</div></div>
            <div class="text-left"><div>${e.title}</div><div class="text-slate-500">الدرجة: ${e.grade}</div></div>
          </div>
          <div class="flex justify-between"><span>الراتب الإجمالي + حوافز:</span><strong>${formatEGP(p.totalGross)}</strong></div>
          <div class="flex justify-between text-rose-700"><span>تأمينات اجتماعية (11% على ${formatEGP(p.insWage)}):</span><strong>-${formatEGP(p.empIns)}</strong></div>
          <div class="flex justify-between text-violet-700"><span>ضريبة كسب العمل (قانون 7/2024 — ${p.taxInfo.columnLabel}):</span><strong>-${formatEGP(p.monthlyTax)}</strong></div>
          <div class="flex justify-between text-rose-700"><span>خصومات وجزاءات:</span><strong>-${formatEGP(p.deduction)}</strong></div>
          <div class="flex justify-between border-t pt-2 text-sm font-extrabold text-emerald-800"><span>صافي الراتب المستحق:</span><span>${formatEGP(p.net)}</span></div>
        </div>
      `;
      const waMsg = encodeURIComponent(`ZAGH HR — قسيمة راتب نوفمبر 2026\nالموظف: ${e.name} (${e.code})\nالإجمالي: ${formatEGP(p.totalGross)}\nتأمينات 11%: -${formatEGP(p.empIns)}\nضريبة كسب العمل: -${formatEGP(p.monthlyTax)}\nخصومات/سلف: -${formatEGP(p.deduction)}\nصافي الراتب المستحق: ${formatEGP(p.net)}`);
      openModal(`قسيمة راتب — ${e.name}`, body, `<a href="https://wa.me/?text=${waMsg}" target="_blank" rel="noopener" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">إرسال عبر واتساب</a><button type="button" onclick="window.sendSinglePayslipEmail(${e.id})" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold">إرسال بالبريد</button><button type="button" onclick="window.print()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">طباعة</button><button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق</button>`);
    };


    window.exportPayrollCSV = function() {
      const rows = [['Code', 'Name', 'Grade', 'Gross', 'InsWage', 'EmpIns_11%', 'MonthlyTax_7_2024', 'NetSalary', 'EmployerIns_18.75%', 'CTC']];
      state.employees.forEach(e => {
        const p = getEmpPayroll(e);
        rows.push([e.code, `"${e.name}"`, e.grade, p.totalGross, p.insWage, p.empIns, p.monthlyTax, p.net, p.coIns, p.ctc]);
      });
      const blob = new Blob(['\uFEFF' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'taxable_payroll_2026.csv'; a.click(); URL.revokeObjectURL(u);
      showToast('تم تصدير كشف الرواتب الضريبي CSV');
    };


    window.openTaxInsMovement = function(empId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      const p = getEmpPayroll(e);
      const body = `
        <div class="space-y-4 text-xs tabular-nums">
          <div class="p-3.5 rounded-xl bg-slate-900 text-white flex flex-wrap justify-between gap-2">
            <div><strong class="text-sm text-amber-400">${e.name}</strong> <span class="text-slate-300">(${e.code} • ${e.title})</span></div>
            <div class="text-slate-300">الدرجة: ${e.grade} • ${p.isInsured ? 'مؤمّن عليه' : 'غير مؤمّن'} • ${p.isTaxable ? 'خاضع للضريبة' : 'غير خاضع'}</div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
              <div class="font-extrabold text-slate-900 border-b pb-1">1. حركة التأمينات الاجتماعية (2026)</div>
              <div class="flex justify-between"><span>الراتب الإجمالي + حوافز:</span><strong>${formatEGP(p.totalGross)}</strong></div>
              <div class="flex justify-between"><span>أجر الاشتراك (2,700–16,700):</span><strong>${formatEGP(p.insWage)}</strong></div>
              <div class="flex justify-between text-rose-700"><span>حصة العامل (11%):</span><strong>-${formatEGP(p.empIns)}</strong></div>
              <div class="flex justify-between text-amber-700"><span>حصة صاحب العمل (18.75%):</span><strong>+${formatEGP(p.coIns)}</strong></div>
            </div>

            <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
              <div class="font-extrabold text-slate-900 border-b pb-1">2. حركة ضريبة كسب العمل (قانون 7/2024)</div>
              <div class="flex justify-between"><span>الإعفاء الشخصي السنوي:</span><strong>20,000 ج.م</strong></div>
              <div class="flex justify-between"><span>الوعاء الضريبي السنوي:</span><strong>${formatEGP(p.taxInfo.taxableAnnual || 0)}</strong></div>
              <div class="flex justify-between text-violet-700"><span>الضريبة السنوية / الشهرية:</span><strong>${formatEGP(p.taxInfo.annualTax)} / ${formatEGP(p.monthlyTax)}</strong></div>
              <div class="flex justify-between text-emerald-700 font-extrabold border-t pt-1"><span>الصافي الشهري (Net):</span><span>${formatEGP(p.net)}</span></div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/60 space-y-2">
            <div class="font-bold text-indigo-900">تفصيل الشرائح المطبقة — ${p.taxInfo.columnLabel}</div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
              ${p.taxInfo.breakdown.length ? p.taxInfo.breakdown.map(b => `
                <div class="p-2 rounded-lg bg-white border border-indigo-100">
                  <div class="text-[10px] text-slate-500">${b.label}</div>
                  <div class="font-extrabold text-indigo-700">${b.rate} ← ${formatEGP(b.tax)}</div>
                </div>
              `).join('') : '<div class="text-emerald-700 font-bold">معفى بالكامل من الضريبة</div>'}
            </div>
          </div>
        </div>
      `;
      const footer = `
        ${hasPerm('canEditEmp') ? `<button type="button" onclick="window.openEditEmpModal(${e.id})" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold">تعديل بيانات وراتب الموظف</button>` : ''}
        <button type="button" onclick="window.openPayslip(${e.id})" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">طباعة القسيمة</button>
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق</button>
      `;
      openModal(`حركة احتساب الضرائب والتأمينات — ${e.name}`, body, footer);
    };

