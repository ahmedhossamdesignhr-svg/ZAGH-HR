// Auto-migrated from the original monolithic index.html <script> block.
import { NAV_ITEMS } from '../core/constants.js';
import { canAccessTab, closeModal, formatEGP, openModal } from '../core/helpers.js';
import { state } from '../core/state.js';


    // Global Command Palette Search (Ctrl+K)
    window.openGlobalSearchModal = function() {
      const body = `
        <div class="space-y-3 text-xs">
          <input id="cmd-search-input" type="text" placeholder="ابحث عن موظف، عقد، مرشح، تذكرة، أو شاشة داخل النظام..." oninput="window.runGlobalSearch(this.value)"
            class="w-full px-4 py-3 rounded-2xl border-2 border-indigo-300 text-sm font-bold focus:outline-none" />
          <div id="cmd-search-results" class="space-y-1.5 max-h-72 overflow-y-auto"></div>
        </div>
      `;
      openModal('البحث السريع الشامل (Global Search — Ctrl+K)', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق (Esc)</button>`);
      setTimeout(() => {
        const inp = document.getElementById('cmd-search-input');
        if (inp) { inp.focus(); window.runGlobalSearch(''); }
      }, 40);
    };


    window.runGlobalSearch = function(query) {
      const box = document.getElementById('cmd-search-results'); if (!box) return;
      const q = (query || '').trim().toLowerCase();
      const hits = [];

      state.employees.forEach(e => {
        if (!q || e.name.toLowerCase().includes(q) || e.code.toLowerCase().includes(q) || e.title.toLowerCase().includes(q)) {
          hits.push({ tag: 'موظف', title: `${e.name} (${e.code})`, sub: `${e.title} • ${formatEGP(e.grossSalary)}`, action: `window.closeModal(); window.openTaxInsMovement(${e.id})` });
        }
      });
      (state.candidates || []).forEach(c => {
        if (!q || c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q)) {
          hits.push({ tag: 'مرشح ATS', title: c.name, sub: `${c.role} • ${c.stage}`, action: `window.closeModal(); window.goTab('recruitment')` });
        }
      });
      (state.tickets || []).forEach(t => {
        if (!q || t.type.toLowerCase().includes(q)) {
          hits.push({ tag: 'تذكرة HR', title: t.type, sub: `${t.status} • SLA ${t.sla}`, action: `window.closeModal(); state.entSubTab='helpdesk'; window.goTab('enterprise_hub')` });
        }
      });
      NAV_ITEMS.filter(n => canAccessTab(n.id)).forEach(n => {
        if (!q || n.label.toLowerCase().includes(q) || n.id.includes(q)) {
          hits.push({ tag: 'شاشة', title: n.label, sub: n.subtitle, action: `window.closeModal(); window.goTab('${n.id}')` });
        }
      });

      box.innerHTML = hits.slice(0, 12).map(h => `
        <button type="button" onclick="${h.action}" class="w-full text-right p-2.5 rounded-xl border border-slate-100 hover:bg-indigo-50 flex items-center justify-between gap-2 transition">
          <div><div class="font-bold text-slate-900">${h.title}</div><div class="text-[11px] text-slate-500">${h.sub}</div></div>
          <span class="px-2 py-0.5 rounded-full bg-slate-100 text-indigo-700 font-bold text-[10px] shrink-0">${h.tag}</span>
        </button>
      `).join('') || '<div class="text-center text-slate-400 py-4">لا توجد نتائج مطابقة</div>';
    };

