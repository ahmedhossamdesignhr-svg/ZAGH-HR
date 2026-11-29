// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, formatEGP, openModal, showToast } from '../core/helpers.js';
import { daysUntil, getEmpPayroll } from '../core/payrollEngine.js';
import { state } from '../core/state.js';


    export let reportDraft = { mode: 'report', period: 'monthly', empId: 'all', monthLabel: 'نوفمبر 2026' };


    window.openReportsCenter = function(mode = 'report', period = 'monthly') {
      reportDraft.mode = mode;
      reportDraft.period = period;
      window.renderReportsModal();
    };


    window.setReportDraft = function(key, val) {
      reportDraft[key] = val;
      window.renderReportsModal();
    };


    window.renderReportsModal = function() {
      const m = reportDraft.mode;
      const period = reportDraft.period;
      const mult = period === 'weekly' ? 0.25 : period === 'quarterly' ? 3 : 1;
      const periodTitle = period === 'weekly' ? 'التقرير الأسبوعي (Weekly HR Report)' : period === 'quarterly' ? 'التقرير الربع سنوي (Q4 2026 Quarterly Report)' : 'التقرير الشهري (Monthly HR Report — نوفمبر 2026)';

      const totals = state.employees.reduce((acc, e) => {
        const p = getEmpPayroll(e);
        acc.gross += p.totalGross * mult;
        acc.empIns += p.empIns * mult;
        acc.coIns += p.coIns * mult;
        acc.tax += p.monthlyTax * mult;
        acc.net += p.net * mult;
        acc.ctc += p.ctc * mult;
        return acc;
      }, { gross: 0, empIns: 0, coIns: 0, tax: 0, net: 0, ctc: 0 });

      const lateMins = state.attendanceLogs.reduce((acc, l) => acc + (l.lateMins || 0), 0);
      const outGeo = state.attendanceLogs.filter(l => l.geoStatus === 'خارج النطاق').length;
      const expContracts = state.employees.filter(e => daysUntil(e.contractEnd) <= 45).length;

      let contentHtml = '';
      if (m === 'report') {
        contentHtml = `
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" onclick="window.setReportDraft('period','weekly')" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${period === 'weekly' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'}">تقرير أسبوعي</button>
            <button type="button" onclick="window.setReportDraft('period','monthly')" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${period === 'monthly' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'}">تقرير شهري</button>
            <button type="button" onclick="window.setReportDraft('period','quarterly')" class="px-3 py-1.5 rounded-xl text-xs font-bold border ${period === 'quarterly' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200'}">تقرير ربع سنوي (3 أشهر)</button>
          </div>

          <div class="print-only-area p-5 rounded-2xl border border-slate-200 bg-white space-y-4 text-xs tabular-nums">
            <div class="flex items-center justify-between border-b pb-3">
              <div>
                <div class="text-base font-extrabold text-slate-900">ZAGH HR — ${periodTitle}</div>
                <div class="text-[11px] text-slate-500">تاريخ الاستخراج: 2026-11-27 • القوة العاملة: ${state.employees.length} موظفين</div>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold">معتمد إداريًا</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div class="p-3 rounded-xl bg-slate-50 border"><div class="text-slate-500">إجمالي الرواتب والحوافز</div><div class="font-extrabold text-slate-900 mt-0.5">${formatEGP(totals.gross)}</div></div>
              <div class="p-3 rounded-xl bg-violet-50 border border-violet-200"><div class="text-violet-700">إجمالي ضريبة كسب العمل</div><div class="font-extrabold text-violet-900 mt-0.5">${formatEGP(totals.tax)}</div></div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">تأمينات (عامل + شركة)</div><div class="font-extrabold text-rose-900 mt-0.5">${formatEGP(totals.empIns + totals.coIns)}</div></div>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700">صافي الرواتب المستحقة</div><div class="font-extrabold text-emerald-900 mt-0.5">${formatEGP(totals.net)}</div></div>
              <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-700">التكلفة الشاملة (CTC)</div><div class="font-extrabold text-indigo-900 mt-0.5">${formatEGP(totals.ctc)}</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800">الامتثال والبصمة</div><div class="font-extrabold text-amber-900 mt-0.5">${expContracts} عقود قريبة • ${outGeo} خارج GPS • ${lateMins} د تأخير</div></div>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-right text-[11px]">
                <thead class="bg-slate-900 text-white">
                  <tr>
                    <th class="px-2.5 py-2">الموظف</th>
                    <th class="px-2.5 py-2">الإجمالي</th>
                    <th class="px-2.5 py-2">تأمين 11%</th>
                    <th class="px-2.5 py-2">الضريبة</th>
                    <th class="px-2.5 py-2">الصافي</th>
                    <th class="px-2.5 py-2">CTC</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.employees.map(e => {
                    const p = getEmpPayroll(e);
                    return `
                      <tr>
                        <td class="px-2.5 py-2 font-bold">${e.name}</td>
                        <td class="px-2.5 py-2">${formatEGP(p.totalGross * mult)}</td>
                        <td class="px-2.5 py-2 text-rose-600">${formatEGP(p.empIns * mult)}</td>
                        <td class="px-2.5 py-2 text-violet-700">${formatEGP(p.monthlyTax * mult)}</td>
                        <td class="px-2.5 py-2 font-bold text-emerald-700">${formatEGP(p.net * mult)}</td>
                        <td class="px-2.5 py-2 font-bold">${formatEGP(p.ctc * mult)}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else {
        const targetList = reportDraft.empId === 'all' ? state.employees : state.employees.filter(e => e.id === Number(reportDraft.empId));
        contentHtml = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label class="block font-bold mb-1">اختر الموظف</label>
              <select onchange="window.setReportDraft('empId', this.value)" class="w-full px-3 py-2 rounded-xl border bg-white">
                <option value="all" ${reportDraft.empId === 'all' ? 'selected' : ''}>جميع الموظفين (حزمة Payslips كاملة)</option>
                ${state.employees.map(e => `<option value="${e.id}" ${String(reportDraft.empId) === String(e.id) ? 'selected' : ''}>${e.name} (${e.code})</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block font-bold mb-1">فترة القسيمة (Payroll Month)</label>
              <select onchange="window.setReportDraft('monthLabel', this.value)" class="w-full px-3 py-2 rounded-xl border bg-white">
                ${['أكتوبر 2026', 'نوفمبر 2026', 'ديسمبر 2026'].map(ml => `<option value="${ml}" ${reportDraft.monthLabel === ml ? 'selected' : ''}>${ml}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="print-only-area space-y-4 max-h-96 overflow-y-auto">
            ${targetList.map(e => {
              const p = getEmpPayroll(e);
              return `
                <div class="p-4 rounded-2xl border border-slate-300 bg-white space-y-2.5 text-xs tabular-nums">
                  <div class="flex justify-between items-center border-b pb-2">
                    <div>
                      <div class="font-extrabold text-sm text-slate-900">ZAGH HR — قسيمة راتب (PAYSLIP)</div>
                      <div class="text-[11px] text-slate-500">الشهر: ${reportDraft.monthLabel} • الموظف: <strong>${e.name}</strong> (${e.code})</div>
                    </div>
                    <div class="text-left text-[11px]">
                      <div class="font-bold text-indigo-700">${e.title}</div>
                      <div class="text-slate-500">${e.dept} • الدرجة ${e.grade}</div>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div class="space-y-1 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-100">
                      <div class="font-bold text-emerald-900 border-b border-emerald-200 pb-1">الاستحقاقات (Earnings)</div>
                      <div class="flex justify-between"><span>الراتب الأساسي:</span><strong>${formatEGP(p.gross)}</strong></div>
                      <div class="flex justify-between"><span>الحوافز والمكافآت:</span><strong>${formatEGP(p.bonus)}</strong></div>
                      <div class="flex justify-between font-bold pt-1 border-t border-emerald-200"><span>إجمالي الاستحقاقات:</span><span>${formatEGP(p.totalGross)}</span></div>
                    </div>
                    <div class="space-y-1 bg-rose-50/60 p-2.5 rounded-xl border border-rose-100">
                      <div class="font-bold text-rose-900 border-b border-rose-200 pb-1">الاستقطاعات (Deductions)</div>
                      <div class="flex justify-between"><span>تأمينات اجتماعية (11%):</span><strong>-${formatEGP(p.empIns)}</strong></div>
                      <div class="flex justify-between"><span>ضريبة كسب العمل (7/2024):</span><strong>-${formatEGP(p.monthlyTax)}</strong></div>
                      <div class="flex justify-between"><span>جزاءات / خصومات:</span><strong>-${formatEGP(p.deduction)}</strong></div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-900 text-white font-extrabold text-sm">
                    <span>صافي الراتب المستحق للصرف (Net Pay):</span>
                    <span class="text-emerald-400">${formatEGP(p.net)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      const body = `
        <div class="space-y-4">
          <div class="flex gap-2 border-b pb-3">
            <button type="button" onclick="window.setReportDraft('mode','report')" class="px-4 py-2 rounded-xl text-xs font-bold ${m === 'report' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}">تقارير (أسبوعي / شهري / ربع سنوي)</button>
            <button type="button" onclick="window.setReportDraft('mode','payslip')" class="px-4 py-2 rounded-xl text-xs font-bold ${m === 'payslip' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}">استخراج قسائم الرواتب (Payslip)</button>
          </div>
          ${contentHtml}
        </div>
      `;

      const footer = `
        <button type="button" onclick="window.exportPeriodReportCSV()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">تصدير Excel / CSV</button>
        <button type="button" onclick="window.print()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">طباعة / حفظ PDF</button>
        <button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق</button>
      `;
      openModal('مركز استخراج التقارير وقسائم الرواتب — ZAGH HR', body, footer);
    };


    window.exportPeriodReportCSV = function() {
      const period = reportDraft.mode === 'payslip' ? 'monthly' : reportDraft.period;
      const mult = period === 'weekly' ? 0.25 : period === 'quarterly' ? 3 : 1;
      const list = (reportDraft.mode === 'payslip' && reportDraft.empId !== 'all')
        ? state.employees.filter(e => e.id === Number(reportDraft.empId))
        : state.employees;
      const rows = [['Period', 'Code', 'Name', 'Department', 'Grade', 'Gross', 'EmpInsurance_11%', 'IncomeTax_7_2024', 'Deductions', 'NetPay', 'EmployerIns_18.75%', 'CTC']];
      list.forEach(e => {
        const p = getEmpPayroll(e);
        rows.push([
          period, e.code, `"${e.name}"`, `"${e.dept}"`, e.grade,
          (p.totalGross * mult).toFixed(2), (p.empIns * mult).toFixed(2), (p.monthlyTax * mult).toFixed(2),
          (p.deduction * mult).toFixed(2), (p.net * mult).toFixed(2), (p.coIns * mult).toFixed(2), (p.ctc * mult).toFixed(2)
        ]);
      });
      const blob = new Blob(['\uFEFF' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = `ZAGH_HR_${reportDraft.mode}_${period}.csv`;
      a.click();
      URL.revokeObjectURL(u);
      showToast('تم استخراج وتحميل التقرير بنجاح');
    };

