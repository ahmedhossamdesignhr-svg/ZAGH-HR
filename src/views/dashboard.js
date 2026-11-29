// Auto-migrated from the original monolithic index.html <script> block.
import { chartInstances, formatEGP, generateLiveAlerts } from '../core/helpers.js';
import { daysUntil, getEmpPayroll } from '../core/payrollEngine.js';
import { state } from '../core/state.js';
import Chart from 'chart.js/auto';


    // =========================================================================
    // 5. MODULE VIEWS
    // =========================================================================
    export function renderDashboard() {
      const totals = state.employees.reduce((acc, e) => {
        const p = getEmpPayroll(e);
        acc.ctc += p.ctc;
        acc.tax += p.monthlyTax;
        acc.net += p.net;
        return acc;
      }, { ctc: 0, tax: 0, net: 0 });
      const liveAlerts = generateLiveAlerts();
      const expiringCount = state.employees.filter(e => daysUntil(e.contractEnd) <= 45).length;
      const outsideGeoCount = state.attendanceLogs.filter(l => l.geoStatus === 'خارج النطاق').length;

      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>إجمالي القوة العاملة</span>
              <span class="p-2 rounded-xl bg-indigo-50 text-indigo-600"><i data-lucide="users" class="w-4 h-4"></i></span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">${state.employees.length} موظف</div>
            <div class="text-xs text-slate-500 mt-1">سجل البصمة اليوم: ${state.attendanceLogs.length} حركة (${outsideGeoCount} خارج النطاق)</div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>تكلفة الشركة الشهرية (CTC)</span>
              <span class="p-2 rounded-xl bg-emerald-50 text-emerald-600"><i data-lucide="banknote" class="w-4 h-4"></i></span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">${formatEGP(totals.ctc)}</div>
            <div class="text-xs text-emerald-700 mt-1">صافي الرواتب: ${formatEGP(totals.net)}</div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>ضريبة كسب العمل الشهرية</span>
              <span class="p-2 rounded-xl bg-violet-50 text-violet-600"><i data-lucide="landmark" class="w-4 h-4"></i></span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">${formatEGP(totals.tax)}</div>
            <div class="text-xs text-slate-500 mt-1">وفق شرائح قانون 7 لسنة 2024</div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div class="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>تنبيهات بريدية وعقود</span>
              <span class="p-2 rounded-xl bg-rose-50 text-rose-600"><i data-lucide="bell-ring" class="w-4 h-4"></i></span>
            </div>
            <div class="text-2xl font-extrabold text-slate-900 mt-2 tabular-nums">${liveAlerts.length} تنبيه</div>
            <div class="text-xs text-rose-600 mt-1">${expiringCount} عقود تنتهي خلال 45 يومًا</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <h3 class="font-bold text-slate-900 text-sm mb-1">تحليل صافي الراتب مقابل الضرائب والتأمينات حسب القسم</h3>
            <p class="text-xs text-slate-500 mb-4">تفصيل التكلفة الشهرية وفق تشريعات مصر 2026</p>
            <div class="relative h-72"><canvas id="dash-cost-chart"></canvas></div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-slate-900 text-sm">رادار التنبيهات الفورية (عقود • GPS • س1)</h3>
              <button type="button" onclick="window.goTab('alerts')" class="text-xs font-bold text-indigo-600 hover:underline">فتح مركز البريد</button>
            </div>
            <div class="space-y-2.5 flex-1 overflow-y-auto max-h-72">
              ${liveAlerts.slice(0, 6).map(a => `
                <div class="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
                  a.severity === 'high' ? 'bg-rose-50 border-rose-200 text-rose-900' :
                  a.severity === 'med' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                  'bg-indigo-50 border-indigo-200 text-indigo-900'
                }">
                  <div>
                    <span class="font-extrabold">[${a.category}]</span> ${a.title}
                  </div>
                  <button type="button" onclick="window.dispatchAlertEmail('${a.id}')" class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white font-bold shadow-2xs">إرسال تنبيه</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const depts = [...new Set(state.employees.map(e => e.dept))];
      const netSeries = depts.map(d => state.employees.filter(e => e.dept === d).reduce((s, e) => s + getEmpPayroll(e).net, 0));
      const taxInsSeries = depts.map(d => state.employees.filter(e => e.dept === d).reduce((s, e) => {
        const p = getEmpPayroll(e);
        return s + p.monthlyTax + p.empIns + p.coIns;
      }, 0));

      const ctx = document.getElementById('dash-cost-chart').getContext('2d');
      chartInstances.dash = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: depts,
          datasets: [
            { label: 'صافي الرواتب (ج.م)', data: netSeries, backgroundColor: '#4f46e5', borderRadius: 6 },
            { label: 'ضرائب + تأمينات (ج.م)', data: taxInsSeries, backgroundColor: '#06b6d4', borderRadius: 6 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
      });
    }

