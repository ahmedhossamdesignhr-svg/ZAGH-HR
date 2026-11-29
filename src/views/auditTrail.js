// Auto-migrated from the original monolithic index.html <script> block.
import { downloadCSVHelper } from '../reports/exports.js';
import { saveState, state } from '../core/state.js';
import { showToast } from '../core/helpers.js';


    // -------------------------------------------------------------------------
    // MODULE 9D: IMMUTABLE AUDIT TRAIL
    // -------------------------------------------------------------------------
    export function renderAuditTrail() {
      const flt = state.auditFilter || 'الكل';
      const logs = (state.auditLog || []).filter(l => flt === 'الكل' || l.severity === flt);
      document.getElementById('view-container').innerHTML = `
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">سجل التدقيق والرقابة الآلي (Audit Trail — للقراءة فقط)</h3>
              <p class="text-xs text-slate-500">يوثق تلقائيًا كل تعديل راتب، حذف موظف، اعتماد إجازة/شيفت، أو إرسال قسائم لحماية النظام من التلاعب</p>
            </div>
            <div class="flex items-center gap-2 text-xs">
              <select onchange="window.setAuditFilter(this.value)" class="px-3 py-1.5 rounded-xl border bg-white font-bold">
                ${['الكل', 'عالي', 'متوسط', 'عادي'].map(v => `<option value="${v}" ${flt === v ? 'selected' : ''}>الأهمية: ${v}</option>`).join('')}
              </select>
              <button type="button" onclick="window.exportAuditCSV()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold">تصدير سجل الرقابة CSV</button>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs">
              <thead class="bg-slate-50 border-b font-bold text-slate-600">
                <tr>
                  <th class="px-3 py-3">التاريخ والوقت</th>
                  <th class="px-3 py-3">المنفّذ (المستخدم)</th>
                  <th class="px-3 py-3">العملية</th>
                  <th class="px-3 py-3">المتأثر</th>
                  <th class="px-3 py-3">التفاصيل</th>
                  <th class="px-3 py-3">الأهمية</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${logs.map(l => `
                  <tr class="hover:bg-slate-50">
                    <td class="px-3 py-3 tabular-nums text-slate-500">${l.timestamp}</td>
                    <td class="px-3 py-3 font-bold text-slate-900">${l.actor}<div class="text-[10px] text-slate-400">${l.role}</div></td>
                    <td class="px-3 py-3 font-bold text-indigo-700">${l.action}</td>
                    <td class="px-3 py-3 font-semibold">${l.target}</td>
                    <td class="px-3 py-3 text-slate-600">${l.details}</td>
                    <td class="px-3 py-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${l.severity === 'عالي' ? 'bg-rose-100 text-rose-800' : l.severity === 'متوسط' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}">${l.severity}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }


    window.setAuditFilter = function(v) { state.auditFilter = v; saveState(); renderAuditTrail(); };

    window.exportAuditCSV = function() {
      const rows = [['Timestamp', 'Actor', 'Role', 'Action', 'Target', 'Details', 'Severity']];
      (state.auditLog || []).forEach(l => rows.push([l.timestamp, `"${l.actor}"`, `"${l.role}"`, `"${l.action}"`, `"${l.target}"`, `"${l.details}"`, `"${l.severity}"`]));
      downloadCSVHelper('ZAGH_HR_Audit_Trail_2026.csv', rows);
      showToast('تم تصدير سجل التدقيق والرقابة CSV');
    };

