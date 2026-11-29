// Auto-migrated from the original monolithic index.html <script> block.
import { INS_MAX_2026, INS_MIN_2026, SALARY_GRADES } from '../core/constants.js';
import { calcFullPayroll } from '../core/payrollEngine.js';
import { closeModal, formatEGP, hasPerm, logAudit, openModal, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 6: EMPLOYEES DIRECTORY (ADD / EDIT / DELETE)
    // -------------------------------------------------------------------------
    export function renderEmployees() {
      const depts = ['الكل', ...new Set(state.employees.map(e => e.dept))];
      const filtered = state.employees.filter(e => {
        const ms = !state.empSearch || e.name.includes(state.empSearch) || e.title.includes(state.empSearch) || e.code.toLowerCase().includes(state.empSearch.toLowerCase());
        const md = state.empDeptFilter === 'الكل' || e.dept === state.empDeptFilter;
        return ms && md;
      });
      document.getElementById('view-container').innerHTML = `
        <div class="bg-white rounded-2xl p-4 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-3 flex-1">
            <input id="emp-search-input" type="text" value="${state.empSearch}" placeholder="ابحث بالاسم أو الكود أو الوظيفة..." class="flex-1 min-w-[200px] max-w-sm px-3 py-2 rounded-xl border border-slate-200 text-xs" />
            <select id="emp-dept-select" class="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white">
              ${depts.map(d => `<option value="${d}" ${state.empDeptFilter === d ? 'selected' : ''}>${d}</option>`).join('')}
            </select>
          </div>
          ${hasPerm('canAddEmp') ? `<button type="button" onclick="window.openAddEmpModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">+ إضافة موظف</button>` : ''}
        </div>

        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div class="overflow-x-auto">
            <table class="w-full text-right text-xs">
              <thead class="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                <tr>
                  <th class="px-4 py-3">الموظف / البصمة</th>
                  <th class="px-4 py-3">المسمى والقسم</th>
                  <th class="px-4 py-3">الدرجة والراتب</th>
                  <th class="px-4 py-3">الحالة</th>
                  <th class="px-4 py-3 text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filtered.map(e => `
                  <tr class="hover:bg-slate-50">
                    <td class="px-4 py-3 font-bold text-slate-900">${e.name}<div class="text-[10px] text-slate-400 tabular-nums">${e.code} • ${e.bioId}</div></td>
                    <td class="px-4 py-3">${e.title}<div class="text-[11px] text-indigo-600">${e.dept}</div></td>
                    <td class="px-4 py-3 tabular-nums font-bold">${formatEGP(e.grossSalary)} <span class="text-[10px] text-slate-500">(${e.grade})</span></td>
                    <td class="px-4 py-3"><span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${e.status === 'نشط' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">${e.status}</span></td>
                    <td class="px-4 py-3 text-center">
                      <div class="inline-flex flex-wrap justify-center gap-1.5">
                        <button type="button" onclick="window.openTaxInsMovement(${e.id})" class="px-2.5 py-1 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 font-bold">ضرائب وتأمينات</button>
                        <button type="button" onclick="window.openDocsVault(${e.id})" class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold">المستندات</button>
                        ${hasPerm('canEditEmp') ? `<button type="button" onclick="window.openEditEmpModal(${e.id})" class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 font-bold">تعديل</button>` : ''}
                        ${hasPerm('canDeleteEmp') ? `<button type="button" onclick="window.deleteEmployee(${e.id})" class="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50" title="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById('emp-search-input').addEventListener('input', ev => {
        state.empSearch = ev.target.value; saveState(); renderEmployees();
        const inp = document.getElementById('emp-search-input'); inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length);
      });
      document.getElementById('emp-dept-select').addEventListener('change', ev => {
        state.empDeptFilter = ev.target.value; saveState(); renderEmployees();
      });
    }


    window.updateLiveEmpTaxPreview = function(formId, boxId) {
      const f = document.getElementById(formId);
      const box = document.getElementById(boxId);
      if (!f || !box) return;
      const g = Number(f.querySelector('[name="grossSalary"]')?.value) || 0;
      const insInp = f.querySelector('[name="insWage"]');
      const insW = insInp ? Number(insInp.value) : g;
      const bon = Number(f.querySelector('[name="bonus"]')?.value) || 0;
      const ded = Number(f.querySelector('[name="deduction"]')?.value) || 0;
      const isIns = f.querySelector('[name="isInsured"]')?.checked !== false;
      const isTax = f.querySelector('[name="isTaxable"]')?.checked !== false;
      const p = calcFullPayroll(g, insW, bon, ded, isIns, isTax);
      box.innerHTML = `
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] tabular-nums">
          <div class="p-2 rounded-lg bg-rose-50 border border-rose-200"><div class="text-rose-700">تأمين عامل 11%</div><div class="font-extrabold text-rose-900">-${formatEGP(p.empIns)}</div></div>
          <div class="p-2 rounded-lg bg-violet-50 border border-violet-200"><div class="text-violet-700">ضريبة كسب العمل</div><div class="font-extrabold text-violet-900">-${formatEGP(p.monthlyTax)}</div></div>
          <div class="p-2 rounded-lg bg-emerald-50 border border-emerald-200"><div class="text-emerald-700">الصافي للموظف</div><div class="font-extrabold text-emerald-900">${formatEGP(p.net)}</div></div>
          <div class="p-2 rounded-lg bg-amber-50 border border-amber-200"><div class="text-amber-700">تأمين شركة 18.75%</div><div class="font-extrabold text-amber-900">${formatEGP(p.coIns)}</div></div>
          <div class="p-2 rounded-lg bg-indigo-50 border border-indigo-200"><div class="text-indigo-700">تكلفة الشركة CTC</div><div class="font-extrabold text-indigo-900">${formatEGP(p.ctc)}</div></div>
        </div>
      `;
    };


    window.openAddEmpModal = function() {
      const body = `
        <form id="add-emp-form" class="space-y-4 text-xs" oninput="window.updateLiveEmpTaxPreview('add-emp-form','add-emp-tax-preview')">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label class="block font-bold mb-1">الاسم الكامل</label><input required name="name" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">البريد الإلكتروني</label><input required type="email" name="email" value="emp@company.com" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">المسمى الوظيفي</label><input required name="title" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">القسم</label><select name="dept" class="w-full px-3 py-2 rounded-xl border bg-white"><option>التسويق</option><option>المبيعات</option><option>خدمة العملاء</option><option>الموارد البشرية والعمليات</option><option>المالية</option></select></div>
            <div><label class="block font-bold mb-1">الدرجة الوظيفية</label><select name="grade" class="w-full px-3 py-2 rounded-xl border bg-white">${SALARY_GRADES.map(g => `<option value="${g.grade}">${g.grade} - ${g.title}</option>`).join('')}</select></div>
            <div><label class="block font-bold mb-1">الراتب الإجمالي (ج.م)</label><input required type="number" name="grossSalary" value="12000" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">الأجر التأميني (2,700–16,700)</label><input required type="number" min="2700" max="16700" name="insWage" value="12000" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">تاريخ انتهاء العقد</label><input required type="date" name="contractEnd" value="2027-11-27" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">نظام العمل</label><select name="workMode" class="w-full px-3 py-2 rounded-xl border bg-white"><option>حضوري</option><option>هجين</option><option>عن بُعد</option></select></div>
            <div class="flex items-center gap-4 pt-4">
              <label class="flex items-center gap-1.5 font-bold cursor-pointer"><input type="checkbox" name="isInsured" checked class="accent-indigo-600" />خاضع للتأمينات</label>
              <label class="flex items-center gap-1.5 font-bold cursor-pointer"><input type="checkbox" name="isTaxable" checked class="accent-violet-600" />خاضع للضرائب</label>
            </div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="font-bold text-slate-800">حركة احتساب الضرائب والتأمينات الفورية قبل الحفظ:</div>
            <div id="add-emp-tax-preview"></div>
          </div>
        </form>
      `;
      openModal('إضافة موظف جديد (مع احتساب الضرائب والتأمينات)', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitAddEmp(true)" class="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold">حفظ وفتح التعديل</button><button type="button" onclick="window.submitAddEmp(false)" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ الموظف</button>`);
      window.updateLiveEmpTaxPreview('add-emp-form', 'add-emp-tax-preview');
    };


    window.submitAddEmp = function(openEditAfter = false) {
      const f = document.getElementById('add-emp-form');
      if (!f.reportValidity()) return;
      const fd = new FormData(f);
      const id = Math.max(0, ...state.employees.map(e => e.id)) + 1;
      const g = Number(fd.get('grossSalary')) || 8000;
      const rawIns = Number(fd.get('insWage')) || g;
      const isInsured = f.querySelector('[name="isInsured"]').checked;
      const isTaxable = f.querySelector('[name="isTaxable"]').checked;
      state.employees.push({
        id, code: 'EMP-' + (100 + id), bioId: 'BIO-' + (100 + id),
        name: fd.get('name'), email: fd.get('email'), title: fd.get('title'),
        dept: fd.get('dept'), grade: fd.get('grade'), contractType: 'محدد المدة (سنوي)',
        workMode: fd.get('workMode'), hireDate: '2026-11-27', contractEnd: fd.get('contractEnd'),
        grossSalary: g, insWage: Math.min(INS_MAX_2026, Math.max(INS_MIN_2026, rawIns)),
        isInsured, isTaxable,
        bonus: 0, deduction: 0, annualBalance: 15, usedAnnual: 0, perfScore: 80, status: 'فترة اختبار', docs: ['nid']
      });
      saveState(); closeModal(); showToast('تمت إضافة الموظف واحتساب الضرائب والتأمينات تلقائيًا'); renderApp();
      if (openEditAfter) window.openEditEmpModal(id);
    };


    window.openEditEmpModal = function(empId) {
      const e = state.employees.find(x => x.id === empId);
      if (!e) return;
      const body = `
        <form id="edit-emp-form" class="space-y-4 text-xs" oninput="window.updateLiveEmpTaxPreview('edit-emp-form','edit-emp-tax-preview')">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label class="block font-bold mb-1">الاسم</label><input required name="name" value="${e.name}" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">المسمى الوظيفي</label><input required name="title" value="${e.title}" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">الراتب الإجمالي</label><input required type="number" name="grossSalary" value="${e.grossSalary}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">الأجر التأميني (2,700–16,700)</label><input required type="number" min="2700" max="16700" name="insWage" value="${e.insWage}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">الحوافز</label><input type="number" name="bonus" value="${e.bonus || 0}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">الخصومات</label><input type="number" name="deduction" value="${e.deduction || 0}" class="w-full px-3 py-2 rounded-xl border tabular-nums" /></div>
            <div><label class="block font-bold mb-1">انتهاء العقد</label><input type="date" name="contractEnd" value="${e.contractEnd}" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">الحالة</label><select name="status" class="w-full px-3 py-2 rounded-xl border bg-white">${['نشط', 'فترة اختبار', 'منتهي الخدمة'].map(s => `<option ${e.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
            <div class="sm:col-span-2 flex items-center gap-5 pt-1">
              <label class="flex items-center gap-1.5 font-bold cursor-pointer"><input type="checkbox" name="isInsured" ${e.isInsured !== false ? 'checked' : ''} class="accent-indigo-600" />خاضع للتأمينات الاجتماعية (11% / 18.75%)</label>
              <label class="flex items-center gap-1.5 font-bold cursor-pointer"><input type="checkbox" name="isTaxable" ${e.isTaxable !== false ? 'checked' : ''} class="accent-violet-600" />خاضع لضريبة كسب العمل (قانون 7/2024)</label>
            </div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="font-bold text-slate-800">حركة احتساب الضرائب والتأمينات المحدّثة فوريًا:</div>
            <div id="edit-emp-tax-preview"></div>
          </div>
        </form>
      `;
      openModal(`تعديل بيانات — ${e.name}`, body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitEditEmp(${e.id})" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">حفظ التعديلات</button>`);
      window.updateLiveEmpTaxPreview('edit-emp-form', 'edit-emp-tax-preview');
    };


    window.submitEditEmp = function(empId) {
      const f = document.getElementById('edit-emp-form');
      if (!f.reportValidity()) return;
      const e = state.employees.find(x => x.id === empId);
      const fd = new FormData(f);
      e.name = fd.get('name'); e.title = fd.get('title');
      e.grossSalary = Number(fd.get('grossSalary')) || e.grossSalary;
      e.insWage = Math.min(INS_MAX_2026, Math.max(INS_MIN_2026, Number(fd.get('insWage')) || e.grossSalary));
      e.bonus = Number(fd.get('bonus')) || 0; e.deduction = Number(fd.get('deduction')) || 0;
      e.contractEnd = fd.get('contractEnd'); e.status = fd.get('status');
      e.isInsured = f.querySelector('[name="isInsured"]').checked;
      e.isTaxable = f.querySelector('[name="isTaxable"]').checked;
      logAudit('تعديل بيانات وراتب موظف', e.name, `الراتب: ${formatEGP(e.grossSalary)} | التأميني: ${formatEGP(e.insWage)} | الحالة: ${e.status}`, 'عالي'); saveState(); closeModal(); showToast('تم تحديث بيانات الموظف وتوثيق العملية في سجل التدقيق'); renderApp();
    };


    window.deleteEmployee = function(id) { const emp = state.employees.find(e => e.id === id); state.employees = state.employees.filter(e => e.id !== id); logAudit('حذف سجل موظف', emp ? emp.name : String(id), 'تم حذف السجل نهائيًا من دليل الموظفين', 'عالي'); saveState(); showToast('تم حذف الموظف وتوثيق العملية في سجل التدقيق', 'warning'); renderApp(); };

