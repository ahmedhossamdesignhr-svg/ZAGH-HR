// Auto-migrated from the original monolithic index.html <script> block.
import { formatEGP, showToast } from '../core/helpers.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 9B: END OF SERVICE SETTLEMENT (EOSB) & FORM S6 GENERATOR
    // -------------------------------------------------------------------------
    export function renderEOSB() {
      const dr = state.eosbDraft || { empId: 4, endDate: '2026-12-31', reason: 'انتهاء عقد محدد المدة' };
      const emp = state.employees.find(e => e.id === Number(dr.empId)) || state.employees[0];
      const startD = new Date(emp.hireDate + 'T00:00:00');
      const endD = new Date((dr.endDate || '2026-12-31') + 'T00:00:00');
      const years = Math.max(0, Math.round(((endD - startD) / (1000 * 60 * 60 * 24 * 365.25)) * 100) / 100);
      const dailyRate = emp.grossSalary / 30;
      const remLeaveDays = Math.max(0, (emp.annualBalance || 0) - (emp.usedAnnual || 0));
      const leavePay = Math.round(dailyRate * remLeaveDays * 100) / 100;

      // EOSB gratuity rule
      let gratuityMonths = 0;
      if (dr.reason === 'إنهاء من صاحب العمل') gratuityMonths = years * 2;
      else if (dr.reason === 'انتهاء عقد محدد المدة') gratuityMonths = Math.min(years, 5) * 0.5 + Math.max(0, years - 5) * 1;
      else gratuityMonths = years >= 2 ? years * 0.5 : 0;
      const gratuityPay = Math.round(emp.grossSalary * gratuityMonths * 100) / 100;

      const unpaidLoans = (state.loans || []).filter(l => l.empId === emp.id && l.status === 'نشط').reduce((sum, l) => sum + ((l.months - l.paidMonths) * l.monthlyInstallment), 0);
      const unreturnedAssets = (state.assets || []).filter(a => a.empId === emp.id && a.status === 'مسلّمة للموظف');
      const netSettlement = Math.max(0, Math.round((leavePay + gratuityPay - unpaidLoans) * 100) / 100);

      const s6Text = `استمارة رقم (6) تأمينات اجتماعية — إخطار بانتهاء اشتراك مؤمن عليه وإخلاء طرف
شركة ZAGH — إدارة الموارد البشرية
تاريخ التحرير: 2026-11-27

اسم المؤمن عليه: ${emp.name} | كود: ${emp.code}
الوظيفة: ${emp.title} | القسم: ${emp.dept}
تاريخ بداية الخدمة: ${emp.hireDate} | تاريخ انتهاء الخدمة: ${dr.endDate} (مدة الخدمة: ${years} سنة)
سبب انتهاء الخدمة: ${dr.reason}
أجر الاشتراك التأميني الأخير: ${formatEGP(emp.insWage)}

ملخص التسوية المالية النهائية:
• مقابل رصيد الإجازات المتبقي (${remLeaveDays} يوم): ${formatEGP(leavePay)}
• مكافأة / مستحقات نهاية الخدمة: ${formatEGP(gratuityPay)}
• خصم رصيد السلف المتبقية: -${formatEGP(unpaidLoans)}
• صافي التسوية النهائية المستحقة: ${formatEGP(netSettlement)}
• حالة العُهد: ${unreturnedAssets.length ? 'تحذير: يوجد ' + unreturnedAssets.length + ' عهدة لم تُسترد بعد' : 'تم إخلاء جميع العُهد بالكامل'}

توقيع الموظف بالاستلام وإخلاء الطرف: .......................   توقيع مدير الموارد البشرية: .......................`;

      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 text-xs">
            <h3 class="font-bold text-slate-900 text-sm">حاسبة التسوية النهائية ومكافأة نهاية الخدمة</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold mb-1">اختر الموظف</label>
                <select onchange="window.updateEOSB('empId', Number(this.value))" class="w-full px-3 py-2 rounded-xl border bg-white">
                  ${state.employees.map(e => `<option value="${e.id}" ${emp.id === e.id ? 'selected' : ''}>${e.name} (${e.code})</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="block font-bold mb-1">تاريخ انتهاء الخدمة</label>
                <input type="date" value="${dr.endDate}" onchange="window.updateEOSB('endDate', this.value)" class="w-full px-3 py-2 rounded-xl border" />
              </div>
              <div class="sm:col-span-2">
                <label class="block font-bold mb-1">سبب انتهاء التعاقد</label>
                <select onchange="window.updateEOSB('reason', this.value)" class="w-full px-3 py-2 rounded-xl border bg-white">
                  ${['انتهاء عقد محدد المدة', 'استقالة', 'إنهاء من صاحب العمل'].map(r => `<option value="${r}" ${dr.reason === r ? 'selected' : ''}>${r}</option>`).join('')}
                </select>
              </div>
            </div>

            ${unreturnedAssets.length ? `
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-bold">
                ⚠️ تنبيه إخلاء طرف: لا يُنصح بصرف التسوية قبل استرداد ${unreturnedAssets.length} عهدة (${unreturnedAssets.map(a => a.name).join('، ')}) من تبويب «السلف والعُهد».
              </div>
            ` : '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">✓ جميع العُهد مخلاة — جاهز لصرف التسوية النهائية.</div>'}

            <div class="space-y-2 p-4 rounded-xl bg-slate-50 border border-slate-200 tabular-nums">
              <div class="flex justify-between"><span>مدة الخدمة المحسوبة:</span><strong>${years} سنة</strong></div>
              <div class="flex justify-between"><span>مقابل رصيد الإجازات (${remLeaveDays} يوم):</span><strong class="text-emerald-700">+${formatEGP(leavePay)}</strong></div>
              <div class="flex justify-between"><span>مكافأة / تعويض نهاية الخدمة:</span><strong class="text-emerald-700">+${formatEGP(gratuityPay)}</strong></div>
              <div class="flex justify-between text-rose-700"><span>خصم السلف المتبقية غير المسددة:</span><strong>-${formatEGP(unpaidLoans)}</strong></div>
              <div class="flex justify-between border-t pt-2 text-sm font-extrabold text-indigo-900"><span>صافي التسوية النهائية المستحقة:</span><span>${formatEGP(netSettlement)}</span></div>
            </div>
          </div>

          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3 text-xs">
            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-sm">استمارة س6 تأمينات وإخلاء الطرف الجاهزة</h3>
              <div class="flex gap-2">
                <button type="button" onclick="window.copyS6Text()" class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 font-bold">نسخ</button>
                <button type="button" onclick="window.print()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white font-bold">طباعة س6</button>
              </div>
            </div>
            <textarea id="s6-textarea" rows="12" class="print-only-area w-full p-4 rounded-xl border border-slate-200 bg-slate-50 leading-relaxed text-slate-800">${s6Text}</textarea>
            <div class="print-only-area flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <div class="font-bold text-slate-800">التوقيع الإلكتروني على استمارة س6 وإخلاء الطرف:</div>
                ${state.signatures && state.signatures['s6_' + emp.id]
                  ? `<img src="${state.signatures['s6_' + emp.id].img}" alt="S6 Signature" class="h-14 mt-1 bg-white rounded-lg border p-1" /><div class="text-[10px] text-emerald-700 font-bold">موقّع بتاريخ ${state.signatures['s6_' + emp.id].date}</div>`
                  : '<div class="text-slate-400 mt-1">بانتظار توقيع الموظف</div>'}
              </div>
              <button type="button" onclick="window.openESignModal('s6', ${emp.id})" class="no-print px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">✍️ توقيع س6 إلكترونيًا</button>
            </div>
          </div>
        </div>
      `;
    }


    window.updateEOSB = function(k, v) {
      if (!state.eosbDraft) state.eosbDraft = { empId: 4, endDate: '2026-12-31', reason: 'انتهاء عقد محدد المدة' };
      state.eosbDraft[k] = v; saveState(); renderEOSB();
    };

    window.copyS6Text = function() {
      const ta = document.getElementById('s6-textarea'); if (!ta) return;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(() => showToast('تم نسخ استمارة س6 وإخلاء الطرف'));
      else { ta.select(); document.execCommand('copy'); showToast('تم نسخ استمارة س6 وإخلاء الطرف'); }
    };

