// Auto-migrated from the original monolithic index.html <script> block.
import { logAudit, showToast } from '../core/helpers.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 8: LEAVES, PERFORMANCE & TRAINING
    // -------------------------------------------------------------------------
    export function renderLeavesPerf() {
      const dr = state.appraisalDraft;
      const weighted = Math.round((dr.kpis * 0.6) + (dr.comp * 0.25) + (dr.disc * 0.15));
      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
            <h3 class="font-bold text-slate-900 text-sm">طلبات الإجازات (قانون العمل 14/2025)</h3>
            <div class="space-y-2 text-xs">
              ${state.leaveRequests.map(r => {
                const emp = state.employees.find(e => e.id === r.empId);
                return `
                  <div class="p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div class="font-bold">${emp ? emp.name : 'موظف'} — ${r.type} (${r.days} يوم)</div>
                      <div class="text-[11px] text-slate-500">${r.from} ← ${r.to} • ${r.reason}</div>
                    </div>
                    ${r.status === 'معلق' ? `
                      <div class="flex gap-1.5">
                        <button type="button" onclick="window.handleLeave(${r.id}, 'معتمد')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold">اعتماد</button>
                        <button type="button" onclick="window.handleLeave(${r.id}, 'مرفوض')" class="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-700 font-bold">رفض</button>
                      </div>
                    ` : `<span class="px-2.5 py-1 rounded-full font-bold ${r.status === 'معتمد' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}">${r.status}</span>`}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
            <h3 class="font-bold text-slate-900 text-sm">تقييم الأداء الموزون (60% KPIs • 25% جدارات • 15% انضباط)</h3>
            <select onchange="window.updateAppraisal('empId', Number(this.value))" class="w-full px-3 py-2 rounded-xl border bg-white">
              ${state.employees.map(e => `<option value="${e.id}" ${dr.empId === e.id ? 'selected' : ''}>${e.name} (الحالي: ${e.perfScore}%)</option>`).join('')}
            </select>
            <div><div class="flex justify-between font-bold"><span>الأهداف (60%)</span><span>${dr.kpis}%</span></div><input type="range" min="0" max="100" value="${dr.kpis}" oninput="window.updateAppraisal('kpis', Number(this.value))" class="w-full accent-indigo-600" /></div>
            <div><div class="flex justify-between font-bold"><span>الجدارات (25%)</span><span>${dr.comp}%</span></div><input type="range" min="0" max="100" value="${dr.comp}" oninput="window.updateAppraisal('comp', Number(this.value))" class="w-full accent-indigo-600" /></div>
            <div><div class="flex justify-between font-bold"><span>الانضباط (15%)</span><span>${dr.disc}%</span></div><input type="range" min="0" max="100" value="${dr.disc}" oninput="window.updateAppraisal('disc', Number(this.value))" class="w-full accent-indigo-600" /></div>
            <div class="flex items-center justify-between p-3 rounded-xl bg-indigo-50 border border-indigo-200">
              <span class="font-bold text-indigo-900">النتيجة الموزونة: ${weighted}%</span>
              <button type="button" onclick="window.saveAppraisal()" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">حفظ التقييم</button>
            </div>
          </div>
        </div>
      `;
    }

    window.handleLeave = function(id, st) {
      const r = state.leaveRequests.find(x => x.id === id); if (!r) return;
      r.status = st;
      if (st === 'معتمد') { const e = state.employees.find(x => x.id === r.empId); if (e) e.usedAnnual += r.days; }
      const empLv = state.employees.find(e => e.id === r.empId); logAudit('قرار طلب إجازة', empLv ? empLv.name : 'موظف', `${r.type} (${r.days} يوم) ← ${st}`, 'متوسط'); saveState(); showToast(`تم تحديث حالة الإجازة إلى: ${st}`); renderLeavesPerf();
    };

    window.updateAppraisal = function(k, v) { state.appraisalDraft[k] = v; saveState(); renderLeavesPerf(); };

    window.saveAppraisal = function() {
      const dr = state.appraisalDraft;
      const e = state.employees.find(x => x.id === dr.empId);
      if (e) { e.perfScore = Math.round((dr.kpis * 0.6) + (dr.comp * 0.25) + (dr.disc * 0.15)); saveState(); showToast(`تم حفظ تقييم ${e.name}`); renderLeavesPerf(); }
    };

