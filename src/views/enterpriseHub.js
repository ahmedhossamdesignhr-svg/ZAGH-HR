// Auto-migrated from the original monolithic index.html <script> block.
import { calcFullPayroll, getEmpPayroll } from '../core/payrollEngine.js';
import { closeModal, formatEGP, logAudit, openModal, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 12: TIER-3 ENTERPRISE HUB (BRANCHES, QR ID, HELPDESK/eNPS, APPROVALS, 2027 BUDGET)
    // -------------------------------------------------------------------------
    export function generateDeterministicQRSvg(codeStr) {
      let hash = 2166136261;
      for (let i = 0; i < codeStr.length; i++) {
        hash ^= codeStr.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      const size = 21;
      let rects = '';
      const isFinder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          let fill = false;
          if (isFinder(r, c)) {
            const lr = r < 7 ? r : r - (size - 7);
            const lc = c < 7 ? c : c - (size - 7);
            fill = lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
          } else {
            const bit = Math.abs((hash + r * 31 + c * 17 + (r * c)) % 3);
            fill = bit === 0;
          }
          if (fill) rects += `<rect x="${c * 6}" y="${r * 6}" width="6" height="6" fill="#0f172a" />`;
        }
      }
      return `<svg viewBox="0 0 ${size * 6} ${size * 6}" class="w-28 h-28 bg-white p-1.5 rounded-xl border border-slate-200">${rects}</svg>`;
    }


    export function renderEnterpriseHub() {
      const sub = state.entSubTab || 'branches';
      let content = '';

      if (sub === 'branches') {
        content = `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 text-xs">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">إدارة تعدد الشركات والفروع (Multi-Company / Multi-Branch)</h3>
                <p class="text-slate-500">التبديل بين الشركات يحدّث تلقائيًا إحداثيات مقر GPS والهوية التشغيلية للنظام</p>
              </div>
              <button type="button" onclick="window.openAddCompanyModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold">+ إضافة شركة / فرع</button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              ${(state.companies || []).map(co => {
                const isAct = Number(state.activeCompanyId) === co.id;
                return `
                  <div class="p-4 rounded-2xl border ${isAct ? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-100' : 'border-slate-200 bg-slate-50/60'} space-y-2">
                    <div class="flex items-center justify-between">
                      <span class="font-extrabold text-slate-900 text-sm">${co.name}</span>
                      ${isAct ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">نشط الآن</span>' : ''}
                    </div>
                    <div class="text-[11px] text-slate-600 tabular-nums">الرقم الضريبي: <strong>${co.taxId}</strong></div>
                    <div class="text-[11px] text-slate-500 tabular-nums">GPS HQ: ${co.hqLat}, ${co.hqLng}</div>
                    ${!isAct ? `<button type="button" onclick="window.switchCompany(${co.id})" class="w-full py-1.5 rounded-xl bg-slate-900 text-white font-bold">تفعيل هذا الفرع</button>` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      } else if (sub === 'qr') {
        const emp = state.employees.find(e => e.id === Number(state.qrEmpId)) || state.employees[0];
        const qrSvg = generateDeterministicQRSvg(`ZAGH-HR|${emp.code}|${emp.bioId}`);
        content = `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
              <h3 class="font-bold text-slate-900 text-sm">مولد كارنيه الموظف الرقمي وبصمة QR</h3>
              <div>
                <label class="block font-bold mb-1">اختر الموظف</label>
                <select onchange="window.setQrEmp(Number(this.value))" class="w-full px-3 py-2 rounded-xl border bg-white">
                  ${state.employees.map(e => `<option value="${e.id}" ${emp.id === e.id ? 'selected' : ''}>${e.name} (${e.code})</option>`).join('')}
                </select>
              </div>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="window.qrInstantCheckIn(${emp.id})" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">مسح QR وتسجيل حضور فوري</button>
                <button type="button" onclick="window.print()" class="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold">طباعة الكارنيه</button>
              </div>
            </div>

            <div class="print-only-area flex justify-center">
              <div class="w-80 rounded-3xl overflow-hidden shadow-xl border border-amber-400/50 bg-[#06111e] text-white">
                <div class="p-4 border-b border-amber-500/20 flex items-center justify-between">
                  <div>
                    <div class="text-lg font-extrabold text-amber-400 tracking-wide">ZAGH HR</div>
                    <div class="text-[10px] text-slate-400">DIGITAL EMPLOYEE ID</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">${emp.status}</span>
                </div>
                <div class="p-5 flex flex-col items-center text-center space-y-3">
                  <div class="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-2xl font-extrabold shadow-lg">${emp.name.charAt(0)}</div>
                  <div>
                    <div class="text-base font-extrabold">${emp.name}</div>
                    <div class="text-xs text-amber-300 font-semibold">${emp.title}</div>
                    <div class="text-[11px] text-slate-400">${emp.dept} • ${emp.code} • ${emp.bioId}</div>
                  </div>
                  ${qrSvg}
                  <div class="text-[10px] text-slate-400 font-mono">VERIFIED QR • ${emp.code}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (sub === 'helpdesk') {
        const scores = state.enpsScores || [9, 10, 8];
        const prom = scores.filter(x => x >= 9).length;
        const det = scores.filter(x => x <= 6).length;
        const enps = scores.length ? Math.round(((prom - det) / scores.length) * 100) : 0;
        content = `
          <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 text-xs">
            <div class="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div class="flex items-center justify-between">
                <h3 class="font-bold text-slate-900 text-sm">مكتب مساعدة الموظفين (HR Helpdesk & SLA)</h3>
                <button type="button" onclick="window.openAddTicketModal()" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-bold">+ فتح تذكرة طلب</button>
              </div>
              <div class="space-y-2.5">
                ${(state.tickets || []).map(t => {
                  const emp = state.employees.find(e => e.id === t.empId);
                  return `
                    <div class="p-3.5 rounded-xl border bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div class="font-bold text-slate-900">${t.type} — <span class="text-indigo-700">${emp ? emp.name : 'موظف'}</span></div>
                        <div class="text-[11px] text-slate-500">الأولوية: ${t.priority} • SLA: ${t.sla} • ${t.date}</div>
                      </div>
                      <button type="button" onclick="window.cycleTicketStatus(${t.id})" class="px-2.5 py-1 rounded-lg font-bold ${t.status === 'مغلق' ? 'bg-emerald-100 text-emerald-800' : t.status === 'قيد التنفيذ' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'}">${t.status} (تحديث)</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
              <h3 class="font-bold text-slate-900 text-sm">مؤشر رضا الموظفين (eNPS Pulse)</h3>
              <div class="p-4 rounded-2xl bg-slate-900 text-white text-center space-y-1">
                <div class="text-xs text-slate-400">مؤشر eNPS الحالي (${scores.length} ردود)</div>
                <div class="text-3xl font-extrabold ${enps >= 30 ? 'text-emerald-400' : enps >= 0 ? 'text-amber-400' : 'text-rose-400'} tabular-nums">${enps > 0 ? '+' + enps : enps}</div>
                <div class="text-[11px] text-slate-300">${enps >= 30 ? 'بيئة عمل ممتازة (خطر استقالة منخفض)' : 'يُنصح بجلسات استماع لتحسين الرضا'}</div>
              </div>
              <div class="space-y-2">
                <div class="font-bold text-slate-700">أضف تقييم رضا جديد (من 0 إلى 10):</div>
                <div class="grid grid-cols-6 gap-1.5">
                  ${[5,6,7,8,9,10].map(v => `<button type="button" onclick="window.addEnpsVote(${v})" class="py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-600 hover:text-white font-bold tabular-nums">${v}</button>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (sub === 'approvals') {
        const stageNames = { 1: '1. المدير المباشر', 2: '2. الموارد البشرية (HR)', 3: '3. الإدارة المالية (معتمد نهائيًا)' };
        content = `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4 text-xs">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">سلسلة الاعتمادات متعددة المستويات (المدير ← HR ← المالية)</h3>
              <p class="text-slate-500">لا تُنفذ التعديلات المالية الكبرى إلا بعد اجتياز المراحل الثلاث بالتسلسل وتوثيقها في سجل التدقيق</p>
            </div>
            <div class="space-y-3">
              ${(state.approvals || []).map(ap => `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div class="font-bold text-slate-900 text-sm">${ap.title}</div>
                      <div class="text-[11px] text-slate-500">مقدم الطلب: ${ap.requester} • القيمة: ${formatEGP(ap.amount)}</div>
                    </div>
                    <span class="px-2.5 py-1 rounded-full font-bold ${ap.status === 'معتمد نهائيًا' ? 'bg-emerald-100 text-emerald-800' : ap.status === 'مرفوض' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}">${ap.status}</span>
                  </div>
                  <div class="grid grid-cols-3 gap-2 text-center text-[11px]">
                    ${[1,2,3].map(st => `
                      <div class="p-2 rounded-lg border font-bold ${ap.stage >= st && ap.status !== 'مرفوض' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white border-slate-200 text-slate-400'}">${stageNames[st]}</div>
                    `).join('')}
                  </div>
                  ${ap.status === 'قيد الاعتماد' ? `
                    <div class="flex gap-2">
                      <button type="button" onclick="window.advanceApproval(${ap.id}, 'approve')" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white font-bold">اعتماد المرحلة التالية</button>
                      <button type="button" onclick="window.advanceApproval(${ap.id}, 'reject')" class="px-3.5 py-1.5 rounded-xl bg-rose-100 text-rose-700 font-bold">رفض الطلب</button>
                    </div>
                  ` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        const bd = state.budgetDraft || { annualRaisePct: 7, newHires: 4, avgNewHireGross: 13500 };
        const curMonthlyCTC = state.employees.reduce((sum, e) => sum + getEmpPayroll(e).ctc, 0);
        const curAnnualCTC = curMonthlyCTC * 12;
        const raiseAnnualCost = curAnnualCTC * ((Number(bd.annualRaisePct) || 0) / 100);
        const singleNewHireCTC = calcFullPayroll(bd.avgNewHireGross, bd.avgNewHireGross).ctc;
        const newHiresAnnualCost = singleNewHireCTC * (Number(bd.newHires) || 0) * 12;
        const forecast2027 = curAnnualCTC + raiseAnnualCost + newHiresAnnualCost;
        const pctGrowth = curAnnualCTC > 0 ? Math.round(((forecast2027 - curAnnualCTC) / curAnnualCTC) * 1000) / 10 : 0;

        content = `
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-5 text-xs tabular-nums">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">مخطط ومحاكي ميزانية القوى العاملة السنوي (2027 Forecast)</h3>
              <p class="text-slate-500">يحسب أثر العلاوة الدورية السنوية (حد أدنى 3% طبقًا لقانون العمل) والتعيينات الجديدة شاملة حصة التأمينات 18.75%</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div class="flex justify-between font-bold mb-1"><span>نسبة العلاوة السنوية (%)</span><span class="text-indigo-700">${bd.annualRaisePct}%</span></div>
                <input type="range" min="3" max="25" value="${bd.annualRaisePct}" oninput="window.updateBudgetDraft('annualRaisePct', Number(this.value))" class="w-full accent-indigo-600" />
              </div>
              <div>
                <label class="block font-bold mb-1">عدد التعيينات الجديدة المخططة</label>
                <input type="number" min="0" max="100" value="${bd.newHires}" oninput="window.updateBudgetDraft('newHires', Number(this.value))" class="w-full px-3 py-2 rounded-xl border font-bold" />
              </div>
              <div>
                <label class="block font-bold mb-1">متوسط الراتب الإجمالي للتعيين الجديد</label>
                <input type="number" min="3000" step="500" value="${bd.avgNewHireGross}" oninput="window.updateBudgetDraft('avgNewHireGross', Number(this.value))" class="w-full px-3 py-2 rounded-xl border font-bold" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div class="p-4 rounded-2xl bg-slate-50 border"><div class="text-slate-500">الميزانية السنوية الحالية</div><div class="text-lg font-extrabold text-slate-900 mt-1">${formatEGP(curAnnualCTC)}</div></div>
              <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200"><div class="text-amber-800">أثر العلاوة السنوية (${bd.annualRaisePct}%)</div><div class="text-lg font-extrabold text-amber-900 mt-1">+${formatEGP(raiseAnnualCost)}</div></div>
              <div class="p-4 rounded-2xl bg-indigo-50 border border-indigo-200"><div class="text-indigo-800">تكلفة ${bd.newHires} تعيينات جديدة/سنة</div><div class="text-lg font-extrabold text-indigo-900 mt-1">+${formatEGP(newHiresAnnualCost)}</div></div>
              <div class="p-4 rounded-2xl bg-slate-900 text-white"><div class="text-amber-400">إجمالي ميزانية 2027 المتوقعة</div><div class="text-lg font-extrabold text-emerald-400 mt-1">${formatEGP(forecast2027)}</div><div class="text-[10px] text-slate-300">نمو الميزانية: +${pctGrowth}%</div></div>
            </div>
          </div>
        `;
      }

      document.getElementById('view-container').innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs">
            <button type="button" onclick="window.setEntSubTab('branches')" class="px-3.5 py-2 rounded-xl font-bold ${sub === 'branches' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">الشركات والفروع</button>
            <button type="button" onclick="window.setEntSubTab('qr')" class="px-3.5 py-2 rounded-xl font-bold ${sub === 'qr' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">كارنيه QR الرقمي</button>
            <button type="button" onclick="window.setEntSubTab('helpdesk')" class="px-3.5 py-2 rounded-xl font-bold ${sub === 'helpdesk' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">التذاكر و eNPS</button>
            <button type="button" onclick="window.setEntSubTab('approvals')" class="px-3.5 py-2 rounded-xl font-bold ${sub === 'approvals' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">سلسلة الاعتمادات</button>
            <button type="button" onclick="window.setEntSubTab('budget')" class="px-3.5 py-2 rounded-xl font-bold ${sub === 'budget' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">ميزانية 2027</button>
          </div>
          ${content}
        </div>
      `;
    }


    window.setEntSubTab = function(t) { state.entSubTab = t; saveState(); renderEnterpriseHub(); };

    window.switchCompany = function(coId) {
      const co = (state.companies || []).find(c => c.id === Number(coId)); if (!co) return;
      state.activeCompanyId = co.id;
      state.geofence.hqName = co.name; state.geofence.lat = co.hqLat; state.geofence.lng = co.hqLng;
      saveState(); showToast(`تم التبديل إلى: ${co.name}`); renderApp();
    };

    window.openAddCompanyModal = function() {
      const body = `
        <form id="add-co-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">اسم الشركة أو الفرع</label><input required name="name" placeholder="مثال: ZAGH فرع الإسكندرية" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الرقم الضريبي</label><input required name="taxId" value="542-819-309" class="w-full px-3 py-2 rounded-xl border font-mono" /></div>
          <div><label class="block font-bold mb-1">خط العرض (Lat)</label><input required type="number" step="0.0001" name="hqLat" value="31.2001" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div class="sm:col-span-2"><label class="block font-bold mb-1">خط الطول (Lng)</label><input required type="number" step="0.0001" name="hqLng" value="29.9187" class="w-full px-3 py-2 rounded-xl border" /></div>
        </form>
      `;
      openModal('إضافة شركة / فرع جديد', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitCompany()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ</button>`);
    };

    window.submitCompany = function() {
      const f = document.getElementById('add-co-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!Array.isArray(state.companies)) state.companies = [];
      state.companies.push({ id: Date.now(), name: fd.get('name'), taxId: fd.get('taxId'), hqLat: Number(fd.get('hqLat')) || 30.04, hqLng: Number(fd.get('hqLng')) || 31.23, status: 'نشط' });
      saveState(); closeModal(); showToast('تمت إضافة الفرع/الشركة بنجاح'); renderApp();
    };

    window.setQrEmp = function(id) { state.qrEmpId = id; saveState(); renderEnterpriseHub(); };

    window.qrInstantCheckIn = function(empId) {
      const emp = state.employees.find(e => e.id === empId); if (!emp) return;
      const t = new Date().toTimeString().slice(0, 5);
      state.attendanceLogs.unshift({ id: Date.now(), empId: emp.id, date: '2026-11-28', type: 'حضور', time: t, method: 'مسح كارنيه QR', distance: 15, geoStatus: 'داخل النطاق', lateMins: 0 });
      logAudit('بصمة كارنيه QR', emp.name, `تسجيل حضور فوري عبر كود QR الساعة ${t}`, 'عادي');
      saveState(); showToast(`تم تسجيل حضور ${emp.name} بمسح QR بنجاح`);
    };

    window.openAddTicketModal = function() {
      const body = `
        <form id="add-tkt-form" class="grid grid-cols-1 gap-3 text-xs">
          <div><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div><label class="block font-bold mb-1">نوع الطلب / التذكرة</label><input required name="type" placeholder="مثال: شهادة مفردات مرتب موجهة للبنك" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">الأولوية</label><select name="priority" class="w-full px-3 py-2 rounded-xl border bg-white"><option>عاجل</option><option>عادي</option></select></div>
        </form>
      `;
      openModal('فتح تذكرة HR Helpdesk', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitTicket()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">فتح التذكرة</button>`);
    };

    window.submitTicket = function() {
      const f = document.getElementById('add-tkt-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!Array.isArray(state.tickets)) state.tickets = [];
      state.tickets.unshift({ id: Date.now(), empId: Number(fd.get('empId')), type: fd.get('type'), priority: fd.get('priority'), sla: fd.get('priority') === 'عاجل' ? '24 ساعة' : '48 ساعة', date: '2026-11-28', status: 'جديد' });
      saveState(); closeModal(); showToast('تم فتح التذكرة وتعيين SLA'); renderEnterpriseHub();
    };

    window.cycleTicketStatus = function(id) {
      const t = (state.tickets || []).find(x => x.id === id); if (!t) return;
      t.status = t.status === 'جديد' ? 'قيد التنفيذ' : t.status === 'قيد التنفيذ' ? 'مغلق' : 'جديد';
      saveState(); renderEnterpriseHub();
    };

    window.addEnpsVote = function(v) {
      if (!Array.isArray(state.enpsScores)) state.enpsScores = [];
      state.enpsScores.push(v); saveState(); showToast(`تم تسجيل تقييم الرضا (${v}/10)`); renderEnterpriseHub();
    };

    window.advanceApproval = function(id, action) {
      const ap = (state.approvals || []).find(x => x.id === id); if (!ap) return;
      if (action === 'reject') { ap.status = 'مرفوض'; }
      else if (ap.stage < 3) { ap.stage += 1; if (ap.stage === 3) ap.status = 'معتمد نهائيًا'; }
      else { ap.status = 'معتمد نهائيًا'; }
      logAudit('سلسلة الاعتمادات', ap.title, `الحالة: ${ap.status} (المرحلة ${ap.stage}/3)`, 'عالي');
      saveState(); showToast(`تم تحديث الاعتماد إلى: ${ap.status}`); renderEnterpriseHub();
    };

    window.updateBudgetDraft = function(k, v) {
      if (!state.budgetDraft) state.budgetDraft = { annualRaisePct: 7, newHires: 4, avgNewHireGross: 13500 };
      state.budgetDraft[k] = v; saveState(); renderEnterpriseHub();
    };

