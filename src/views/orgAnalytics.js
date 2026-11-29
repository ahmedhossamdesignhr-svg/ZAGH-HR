// Auto-migrated from the original monolithic index.html <script> block.
import { SALARY_GRADES } from '../core/constants.js';
import { chartInstances, formatEGP, logAudit, showToast } from '../core/helpers.js';
import { saveState, state } from '../core/state.js';
import Chart from 'chart.js/auto';


    // -------------------------------------------------------------------------
    // MODULE 10: INTERACTIVE ORG CHART & PEOPLE ANALYTICS
    // -------------------------------------------------------------------------
    export function getManagerId(e) {
      if (e.managerId !== undefined) return e.managerId;
      if (e.id === 6) return null; // Top HR & Ops Manager
      if (e.id === 2 || e.id === 5) return 1; // Report to Marketing Manager
      return 6; // Report to top manager
    }


    export function renderOrgAnalytics() {
      const emps = state.employees || [];
      const meta = state.analyticsMeta || { avgTimeToHireDays: 18, costPerHireEGP: 3200, exitsLast12Months: 1 };
      const turnoverRate = emps.length ? Math.round((meta.exitsLast12Months / emps.length) * 1000) / 10 : 0;

      // Compa-Ratio calculation
      const compaRows = emps.map(e => {
        const gObj = SALARY_GRADES.find(g => g.grade === e.grade) || SALARY_GRADES[1];
        const ratio = Math.round((e.grossSalary / gObj.mid) * 100);
        const status = ratio < 85 ? 'أقل من السوق' : ratio > 115 ? 'أعلى من النطاق' : 'متوازن وعادل';
        return { emp: e, gradeMid: gObj.mid, ratio, status };
      });
      const avgCompa = compaRows.length ? Math.round(compaRows.reduce((a, b) => a + b.ratio, 0) / compaRows.length) : 100;

      // Build Org Tree levels
      const roots = emps.filter(e => getManagerId(e) === null);
      const getDirectReports = (mgrId) => emps.filter(e => getManagerId(e) === mgrId);

      const renderNodeCard = (e, depth = 0) => {
        const subs = getDirectReports(e.id);
        return `
          <div class="${depth > 0 ? 'mr-6 border-r-2 border-indigo-200 pr-4 mt-2.5' : 'mt-2'}">
            <div class="p-3.5 rounded-2xl border ${depth === 0 ? 'bg-slate-900 text-white border-amber-400/40' : 'bg-white border-slate-200'} flex flex-wrap items-center justify-between gap-2 shadow-2xs">
              <div>
                <div class="font-extrabold text-xs ${depth === 0 ? 'text-amber-400' : 'text-slate-900'}">${e.name} <span class="text-[10px] opacity-75">(${e.code})</span></div>
                <div class="text-[11px] ${depth === 0 ? 'text-slate-300' : 'text-slate-500'}">${e.title} • ${e.dept}</div>
              </div>
              <div class="flex items-center gap-2 text-[11px]">
                <span class="px-2 py-0.5 rounded-full font-bold ${depth === 0 ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-700'}">نطاق الإشراف: ${subs.length}</span>
                <select onchange="window.changeEmployeeManager(${e.id}, this.value)" class="px-2 py-1 rounded-lg border text-[10px] bg-white text-slate-800" title="تغيير المدير المباشر">
                  <option value="">إدارة عليا (بدون مدير)</option>
                  ${emps.filter(m => m.id !== e.id).map(m => `<option value="${m.id}" ${getManagerId(e) === m.id ? 'selected' : ''}>يتبع: ${m.name}</option>`).join('')}
                </select>
              </div>
            </div>
            ${subs.map(child => renderNodeCard(child, depth + 1)).join('')}
          </div>
        `;
      };

      document.getElementById('view-container').innerHTML = `
        <!-- People Analytics KPIs -->
        <div class="grid grid-cols-2 xl:grid-cols-4 gap-4 text-xs tabular-nums">
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">معدل الدوران الوظيفي (Turnover)</div><div class="text-2xl font-extrabold text-rose-600 mt-1">${turnoverRate}%</div><div class="text-[11px] text-slate-400">${meta.exitsLast12Months} مغادرة خلال 12 شهرًا</div></div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">متوسط زمن التوظيف (Time-to-Hire)</div><div class="text-2xl font-extrabold text-indigo-700 mt-1">${meta.avgTimeToHireDays} يومًا</div><div class="text-[11px] text-slate-400">من نشر الشاغر حتى توقيع العرض</div></div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">متوسط تكلفة التعيين (Cost/Hire)</div><div class="text-2xl font-extrabold text-amber-600 mt-1">${formatEGP(meta.costPerHireEGP)}</div><div class="text-[11px] text-slate-400">شاملة الإعلانات والاختبارات</div></div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500 font-semibold">متوسط عدالة الرواتب (Compa-Ratio)</div><div class="text-2xl font-extrabold text-emerald-700 mt-1">${avgCompa}%</div><div class="text-[11px] text-slate-400">النطاق المثالي: 85% – 115%</div></div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <!-- Interactive Org Chart -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">الهيكل التنظيمي التفاعلي (Interactive Org Chart)</h3>
              <p class="text-xs text-slate-500">يمكنك نقل أي موظف تحت مدير آخر من القائمة لتتحدث الشجرة ونطاق الإشراف فورًا</p>
            </div>
            <div>
              ${roots.length ? roots.map(r => renderNodeCard(r, 0)).join('') : emps.map(r => renderNodeCard(r, 0)).join('')}
            </div>
          </div>

          <!-- Compa-Ratio Chart & Table -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">مؤشر عدالة الرواتب مقارنةً بسلم الدرجات (Compa-Ratio)</h3>
              <p class="text-xs text-slate-500">مقارنة راتب كل موظف بمتوسط درجته الوظيفية (G1–G6)</p>
            </div>
            <div class="relative h-60"><canvas id="compa-chart"></canvas></div>
            <div class="overflow-x-auto">
              <table class="w-full text-right text-xs tabular-nums">
                <thead class="bg-slate-50 border-b font-bold text-slate-600">
                  <tr><th class="px-2.5 py-2">الموظف</th><th class="px-2.5 py-2">الدرجة</th><th class="px-2.5 py-2">الراتب / المتوسط</th><th class="px-2.5 py-2">Compa-Ratio</th><th class="px-2.5 py-2">التقييم</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${compaRows.map(r => `
                    <tr>
                      <td class="px-2.5 py-2 font-bold">${r.emp.name}</td>
                      <td class="px-2.5 py-2">${r.emp.grade}</td>
                      <td class="px-2.5 py-2">${formatEGP(r.emp.grossSalary)} / ${formatEGP(r.gradeMid)}</td>
                      <td class="px-2.5 py-2 font-extrabold text-indigo-700">${r.ratio}%</td>
                      <td class="px-2.5 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${r.status === 'متوازن وعادل' ? 'bg-emerald-100 text-emerald-800' : r.status === 'أقل من السوق' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">${r.status}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      const ctx = document.getElementById('compa-chart').getContext('2d');
      chartInstances.compa = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: compaRows.map(r => r.emp.name.split(' ')[0]),
          datasets: [{
            label: 'Compa-Ratio %',
            data: compaRows.map(r => r.ratio),
            backgroundColor: compaRows.map(r => r.ratio < 85 ? '#f43f5e' : r.ratio > 115 ? '#f59e0b' : '#10b981'),
            borderRadius: 6
          }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, max: 140 } } }
      });
    }


    window.changeEmployeeManager = function(empId, newMgrVal) {
      const emp = state.employees.find(e => e.id === empId);
      if (!emp) return;
      emp.managerId = newMgrVal === '' ? null : Number(newMgrVal);
      logAudit('تعديل الهيكل التنظيمي', emp.name, `تغيير خط التبعية الإدارية`, 'عادي');
      saveState(); showToast('تم تحديث الهيكل التنظيمي ونطاق الإشراف'); renderOrgAnalytics();
    };

