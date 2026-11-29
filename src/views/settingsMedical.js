// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, formatEGP, logAudit, openModal, showToast } from '../core/helpers.js';
import { daysUntil } from '../core/payrollEngine.js';
import { setState, getDefaultState, saveState, state } from '../core/state.js';
import { renderApp } from '../app.js';


    // -------------------------------------------------------------------------
    // MODULE 13: WHITE-LABEL SETTINGS, PRIVATE MEDICAL INSURANCE & FULL BACKUP
    // -------------------------------------------------------------------------
    export function applyWhiteLabelBranding() {
      const cfg = state.brandConfig || {};
      const name = cfg.brandName || 'ZAGH HR';
      ['brand-title-login', 'brand-title-side', 'brand-title-mob'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = name;
      });
      document.title = name + ' | نظام إدارة الموارد البشرية المتكامل';
      if (cfg.customLogo) {
        document.querySelectorAll('img[alt="ZAGH HR"]').forEach(img => { img.src = cfg.customLogo; });
      }
    }


    export function renderSettingsMedical() {
      const sub = state.settingsSubTab || 'whitelabel';
      const cfg = state.brandConfig || getDefaultState().brandConfig;
      const pol = state.medicalPolicy || getDefaultState().medicalPolicy;
      const polDaysLeft = daysUntil(pol.renewalDate);
      const medTotal = (state.medicalMembers || []).filter(m => m.status === 'ساري').reduce((a, b) => a + (Number(b.annualCost) || 0), 0);

      let content = '';
      if (sub === 'whitelabel') {
        content = `
          <form id="whitelabel-form" class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-5 text-xs">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">إعدادات الهوية القابلة للتخصيص والثوابت القانونية (White-Label)</h3>
              <p class="text-slate-500">عدّل اسم النظام، اللوجو، أرقام التسجيل، وحدود التأمينات والضرائب ديناميكيًا دون تعديل الكود</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div><label class="block font-bold mb-1">اسم النظام / الشركة (Brand Name)</label><input required name="brandName" value="${cfg.brandName}" class="w-full px-3 py-2 rounded-xl border font-bold" /></div>
              <div><label class="block font-bold mb-1">الرقم الضريبي للمنشأة</label><input name="taxRegNo" value="${cfg.taxRegNo}" class="w-full px-3 py-2 rounded-xl border font-mono" /></div>
              <div><label class="block font-bold mb-1">رقم المنشأة التأميني</label><input name="insRegNo" value="${cfg.insRegNo}" class="w-full px-3 py-2 rounded-xl border font-mono" /></div>
              <div><label class="block font-bold mb-1">الحد الأدنى للأجر التأميني (ج.م)</label><input type="number" name="insMin" value="${cfg.insMin}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
              <div><label class="block font-bold mb-1">الحد الأقصى للأجر التأميني (ج.م)</label><input type="number" name="insMax" value="${cfg.insMax}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
              <div><label class="block font-bold mb-1">الإعفاء الضريبي الشخصي السنوي (ج.م)</label><input type="number" name="personalExemption" value="${cfg.personalExemption}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
              <div><label class="block font-bold mb-1">حصة العامل بالتأمينات (%)</label><input type="number" step="0.25" name="empInsPct" value="${cfg.empInsPct}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
              <div><label class="block font-bold mb-1">حصة صاحب العمل بالتأمينات (%)</label><input type="number" step="0.25" name="coInsPct" value="${cfg.coInsPct}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
              <div>
                <label class="block font-bold mb-1">رفع لوجو جديد (لعميل آخر)</label>
                <input type="file" accept="image/*" onchange="window.uploadCustomLogo(event)" class="w-full text-xs" />
              </div>
            </div>
            <div class="flex flex-wrap gap-2 pt-2 border-t">
              <button type="button" onclick="window.saveWhiteLabelSettings()" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">حفظ وتطبيق الإعدادات فورًا</button>
              <button type="button" onclick="window.exportFullBackupJSON()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">تحميل نسخة احتياطية كاملة (JSON)</button>
              <label class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold cursor-pointer">
                استعادة نسخة احتياطية (JSON)
                <input type="file" accept=".json,application/json" onchange="window.importFullBackupJSON(event)" class="hidden" />
              </label>
            </div>
          </form>
        `;
      } else {
        content = `
          <div class="space-y-5 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
              <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">شركة التأمين الطبي / الوثيقة</div><div class="font-extrabold text-slate-900 mt-1">${pol.provider}</div><div class="text-[11px] text-indigo-600 font-mono">${pol.policyNo}</div></div>
              <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">موعد تجديد البوليصة السنوية</div><div class="font-extrabold text-amber-700 mt-1">${pol.renewalDate}</div><div class="text-[11px] text-slate-500">متبقي ${polDaysLeft} يومًا للتجديد</div></div>
              <div class="bg-white rounded-2xl p-4 border border-slate-200"><div class="text-slate-500">إجمالي التكلفة الطبية السنوية</div><div class="text-xl font-extrabold text-emerald-700 mt-1">${formatEGP(medTotal)}</div><div class="text-[11px] text-slate-500">${(state.medicalMembers || []).filter(m => m.status === 'ساري').length} موظفين مشتركين</div></div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-bold text-slate-900 text-sm">سجل المؤمّن عليهم طبيًا والفئات (Class A / B / C)</h3>
                <button type="button" onclick="window.openAddMedicalModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold">+ إضافة موظف للتأمين الطبي</button>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-right tabular-nums">
                  <thead class="bg-slate-50 border-b font-bold text-slate-600">
                    <tr><th class="px-3 py-2.5">الموظف</th><th class="px-3 py-2.5">الفئة الطبية</th><th class="px-3 py-2.5">أفراد الأسرة</th><th class="px-3 py-2.5">رقم الكارت</th><th class="px-3 py-2.5">القسط السنوي</th><th class="px-3 py-2.5">الحالة</th></tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${(state.medicalMembers || []).map(m => {
                      const emp = state.employees.find(e => e.id === m.empId);
                      return `
                        <tr>
                          <td class="px-3 py-2.5 font-bold">${emp ? emp.name : 'موظف'}</td>
                          <td class="px-3 py-2.5 font-semibold text-indigo-700">${m.tier}</td>
                          <td class="px-3 py-2.5">${m.dependents} تابع</td>
                          <td class="px-3 py-2.5 font-mono text-slate-600">${m.cardNo}</td>
                          <td class="px-3 py-2.5 font-bold">${formatEGP(m.annualCost)}</td>
                          <td class="px-3 py-2.5"><button type="button" onclick="window.toggleMedicalStatus(${m.id})" class="px-2.5 py-1 rounded-lg font-bold ${m.status === 'ساري' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">${m.status}</button></td>
                        </tr>
                      `;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }

      document.getElementById('view-container').innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs">
            <button type="button" onclick="window.setSettingsSubTab('whitelabel')" class="px-4 py-2 rounded-xl font-bold ${sub === 'whitelabel' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">إعدادات الهوية (White-Label) والنسخ الاحتياطي</button>
            <button type="button" onclick="window.setSettingsSubTab('medical')" class="px-4 py-2 rounded-xl font-bold ${sub === 'medical' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'}">التأمين الطبي الخاص والمزايا</button>
          </div>
          ${content}
        </div>
      `;
    }


    window.setSettingsSubTab = function(t) { state.settingsSubTab = t; saveState(); renderSettingsMedical(); };


    window.uploadCustomLogo = function(ev) {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = e => {
        if (!state.brandConfig) state.brandConfig = getDefaultState().brandConfig;
        state.brandConfig.customLogo = e.target.result;
        saveState(); applyWhiteLabelBranding(); showToast('تم تحديث شعار النظام بنجاح');
      };
      r.readAsDataURL(f);
    };


    window.saveWhiteLabelSettings = function() {
      const f = document.getElementById('whitelabel-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!state.brandConfig) state.brandConfig = getDefaultState().brandConfig;
      state.brandConfig.brandName = fd.get('brandName') || 'ZAGH HR';
      state.brandConfig.taxRegNo = fd.get('taxRegNo');
      state.brandConfig.insRegNo = fd.get('insRegNo');
      state.brandConfig.insMin = Number(fd.get('insMin')) || 2700;
      state.brandConfig.insMax = Number(fd.get('insMax')) || 16700;
      state.brandConfig.empInsPct = Number(fd.get('empInsPct')) || 11;
      state.brandConfig.coInsPct = Number(fd.get('coInsPct')) || 18.75;
      state.brandConfig.personalExemption = Number(fd.get('personalExemption')) || 20000;
      logAudit('تحديث إعدادات White-Label', state.brandConfig.brandName, `تحديث الحدود التأمينية والهوية التشغيلية`, 'عالي');
      saveState(); applyWhiteLabelBranding(); showToast('تم حفظ وتطبيق الإعدادات على جميع حسابات النظام'); renderApp();
    };


    window.exportFullBackupJSON = function() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'ZAGH_HR_Full_Backup_2026.json'; a.click(); URL.revokeObjectURL(u);
      logAudit('تصدير نسخة احتياطية كاملة', 'Full System JSON', 'تم تحميل نسخة احتياطية كاملة لبيانات النظام', 'متوسط');
      showToast('تم تحميل النسخة الاحتياطية الكاملة (JSON)');
    };


    window.importFullBackupJSON = function(ev) {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = e => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (parsed && Array.isArray(parsed.employees)) {
            setState({ ...getDefaultState(), ...parsed });
            saveState(); applyWhiteLabelBranding(); showToast('تمت استعادة النسخة الاحتياطية الكاملة بنجاح'); renderApp();
          } else { showToast('ملف النسخة الاحتياطية غير صالح', 'error'); }
        } catch (err) { showToast('تعذر قراءة ملف JSON', 'error'); }
      };
      r.readAsText(f);
    };


    window.openAddMedicalModal = function() {
      const body = `
        <form id="add-med-form" class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="sm:col-span-2"><label class="block font-bold mb-1">الموظف</label><select name="empId" class="w-full px-3 py-2 rounded-xl border bg-white">${state.employees.map(e => `<option value="${e.id}">${e.name}</option>`).join('')}</select></div>
          <div><label class="block font-bold mb-1">الفئة الطبية</label><select name="tier" class="w-full px-3 py-2 rounded-xl border bg-white"><option>Class A (VIP)</option><option>Class B (Standard)</option><option>Class C (Basic)</option></select></div>
          <div><label class="block font-bold mb-1">عدد أفراد الأسرة (التابعين)</label><input type="number" min="0" name="dependents" value="0" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
          <div><label class="block font-bold mb-1">رقم الكارت الطبي</label><input required name="cardNo" value="AXA-9910" class="w-full px-3 py-2 rounded-xl border font-mono" /></div>
          <div><label class="block font-bold mb-1">التكلفة السنوية (ج.م)</label><input required type="number" name="annualCost" value="9500" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
        </form>
      `;
      openModal('إضافة مشترك للتأمين الطبي الخاص', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitMedicalMember()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة</button>`);
    };

    window.submitMedicalMember = function() {
      const f = document.getElementById('add-med-form'); if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!Array.isArray(state.medicalMembers)) state.medicalMembers = [];
      state.medicalMembers.unshift({ id: Date.now(), empId: Number(fd.get('empId')), tier: fd.get('tier'), dependents: Number(fd.get('dependents')) || 0, cardNo: fd.get('cardNo'), annualCost: Number(fd.get('annualCost')) || 0, status: 'ساري' });
      saveState(); closeModal(); showToast('تمت إضافة الموظف لوثيقة التأمين الطبي'); renderSettingsMedical();
    };

    window.toggleMedicalStatus = function(id) {
      const m = (state.medicalMembers || []).find(x => x.id === id); if (!m) return;
      m.status = m.status === 'ساري' ? 'مستبعد' : 'ساري'; saveState(); renderSettingsMedical();
    };

