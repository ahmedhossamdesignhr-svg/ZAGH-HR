// Auto-migrated from the original monolithic index.html <script> block.
import { INS_MAX_2026, INS_MIN_2026 } from '../core/constants.js';
import { formatEGP, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 7: RECRUITMENT (ATS & 100-POINT SCORECARD)
    // -------------------------------------------------------------------------
    export function renderRecruitment() {
      const stages = ['فرز مبدئي', 'مقابلة HR', 'تاسك عملي', 'مقابلة فنية', 'عرض عمل', 'تم التعيين', 'مرفوض'];
      const d = state.scorecardDraft;
      const total = Number(d.tech) + Number(d.problem) + Number(d.comm) + Number(d.culture) + Number(d.commit);
      const dec = d.redFlag ? 'رفض فوري (Red Flag Veto)' : total >= 85 ? 'توصية قوية بالتعيين' : total >= 70 ? 'قائمة انتظار' : 'غير مناسب';

      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div class="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <h3 class="font-bold text-slate-900 text-sm">مسار المرشحين (ATS)</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-right text-xs">
                <thead class="bg-slate-50 border-b font-bold text-slate-600">
                  <tr><th class="px-3 py-3">المرشح</th><th class="px-3 py-3">الوظيفة</th><th class="px-3 py-3">المرحلة</th><th class="px-3 py-3">التقييم</th><th class="px-3 py-3">إجراء</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${state.candidates.map(c => `
                    <tr>
                      <td class="px-3 py-3 font-bold">${c.name}<div class="text-[10px] text-slate-400">${c.source} • ${formatEGP(c.expectedSalary)}</div></td>
                      <td class="px-3 py-3">${c.role}</td>
                      <td class="px-3 py-3">
                        <select onchange="window.updateCandStage(${c.id}, this.value)" class="px-2 py-1 rounded-lg border text-[11px] bg-white">
                          ${stages.map(s => `<option value="${s}" ${c.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
                        </select>
                      </td>
                      <td class="px-3 py-3 font-bold tabular-nums ${c.redFlag ? 'text-rose-600' : 'text-emerald-700'}">${c.score}/100 ${c.redFlag ? '🚩' : ''}</td>
                      <td class="px-3 py-3">${c.stage !== 'تم التعيين' ? `<button type="button" onclick="window.hireCandidate(${c.id})" class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold">تعيين</button>` : '✓ تم'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
            <h3 class="font-bold text-slate-900 text-sm">بطاقة التقييم (100 نقطة + الفيتو)</h3>
            ${[
              { k: 'tech', l: 'الكفاءة الفنية والتاسك', m: 40 },
              { k: 'problem', l: 'حل المشكلات', m: 20 },
              { k: 'comm', l: 'التواصل والوضوح', m: 15 },
              { k: 'culture', l: 'الملاءمة الثقافية', m: 15 },
              { k: 'commit', l: 'الالتزام والجدية', m: 10 }
            ].map(i => `
              <div>
                <div class="flex justify-between font-bold mb-1"><span>${i.l}</span><span class="tabular-nums">${d[i.k]}/${i.m}</span></div>
                <input type="range" min="0" max="${i.m}" value="${d[i.k]}" oninput="window.updateScorecard('${i.k}', this.value)" class="w-full accent-indigo-600" />
              </div>
            `).join('')}
            <label class="flex items-center gap-2 p-2.5 rounded-xl bg-rose-50 border border-rose-200 font-bold text-rose-800">
              <input type="checkbox" ${d.redFlag ? 'checked' : ''} onchange="window.updateScorecard('redFlag', this.checked)" class="accent-rose-600" />
              تفعيل قاعدة الفيتو (Red Flag Veto)
            </label>
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-center">
              <div class="text-xl font-extrabold text-indigo-800 tabular-nums">${total} / 100</div>
              <div class="font-bold text-indigo-900">${dec}</div>
            </div>
          </div>
        </div>
      `;
    }

    window.updateCandStage = function(id, s) { const c = state.candidates.find(x => x.id === id); if (c) { c.stage = s; saveState(); renderRecruitment(); } };

    window.hireCandidate = function(id) {
      const c = state.candidates.find(x => x.id === id); if (!c) return;
      c.stage = 'تم التعيين';
      const nid = Math.max(0, ...state.employees.map(e => e.id)) + 1;
      state.employees.push({
        id: nid, code: 'EMP-' + (100 + nid), bioId: 'BIO-' + (100 + nid), name: c.name, email: 'new@company.com',
        title: c.role, dept: 'التسويق', grade: 'G2', contractType: 'محدد المدة (سنوي)', workMode: 'حضوري',
        hireDate: '2026-11-27', contractEnd: '2027-11-27', grossSalary: c.expectedSalary,
        insWage: Math.min(INS_MAX_2026, Math.max(INS_MIN_2026, c.expectedSalary)),
        bonus: 0, deduction: 0, annualBalance: 15, usedAnnual: 0, perfScore: c.score, status: 'فترة اختبار', docs: ['nid']
      });
      saveState(); showToast(`تم تعيين ${c.name} وإضافته لدليل الموظفين`); renderApp();
    };

    window.updateScorecard = function(k, v) { state.scorecardDraft[k] = k === 'redFlag' ? Boolean(v) : Number(v); saveState(); renderRecruitment(); };

