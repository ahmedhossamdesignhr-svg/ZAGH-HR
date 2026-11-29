// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, logAudit, openModal, showToast } from '../core/helpers.js';
import { renderApp } from '../app.js';
import { saveState, state } from '../core/state.js';


    // E-Signature Pad Modal (Mouse + Touch)
    export let sigCtx = null, sigDrawing = false, sigHasInk = false;

    window.openESignModal = function(docType, refId) {
      const labelMap = { contract: 'عقد العمل الرسمي', s6: 'استمارة س6 وإخلاء الطرف', asset: 'إقرار استلام العهدة' };
      const body = `
        <div class="space-y-3 text-xs text-center">
          <div class="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold">وقّع بالماوس أو باللمس داخل المربع أدناه لاعتماد: ${labelMap[docType] || 'المستند'}</div>
          <canvas id="esign-canvas" width="520" height="200" class="w-full max-w-full bg-white border-2 border-dashed border-slate-300 rounded-2xl cursor-crosshair touch-none mx-auto"></canvas>
          <div class="flex justify-center gap-2">
            <button type="button" onclick="window.clearESignCanvas()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">مسح التوقيع</button>
          </div>
        </div>
      `;
      openModal('لوحة التوقيع الإلكتروني (E-Signature Pad)', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.saveESignature('${docType}', ${refId})" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">اعتماد وحفظ التوقيع</button>`);

      const canvas = document.getElementById('esign-canvas');
      if (!canvas) return;
      sigCtx = canvas.getContext('2d');
      sigCtx.lineWidth = 2.6;
      sigCtx.lineCap = 'round';
      sigCtx.strokeStyle = '#0f172a';
      sigHasInk = false;

      const getPos = (ev) => {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const pt = ev.touches ? ev.touches[0] : ev;
        return { x: (pt.clientX - rect.left) * scaleX, y: (pt.clientY - rect.top) * scaleY };
      };
      const start = (ev) => { ev.preventDefault(); sigDrawing = true; sigHasInk = true; const p = getPos(ev); sigCtx.beginPath(); sigCtx.moveTo(p.x, p.y); };
      const move = (ev) => { if (!sigDrawing) return; ev.preventDefault(); const p = getPos(ev); sigCtx.lineTo(p.x, p.y); sigCtx.stroke(); };
      const stop = () => { sigDrawing = false; };

      canvas.addEventListener('mousedown', start);
      canvas.addEventListener('mousemove', move);
      window.addEventListener('mouseup', stop);
      canvas.addEventListener('touchstart', start, { passive: false });
      canvas.addEventListener('touchmove', move, { passive: false });
      canvas.addEventListener('touchend', stop);
    };


    window.clearESignCanvas = function() {
      const c = document.getElementById('esign-canvas');
      if (c && sigCtx) { sigCtx.clearRect(0, 0, c.width, c.height); sigHasInk = false; }
    };


    window.saveESignature = function(docType, refId) {
      const c = document.getElementById('esign-canvas');
      if (!c || !sigHasInk) { showToast('يرجى رسم التوقيع داخل المربع أولًا', 'warning'); return; }
      if (!state.signatures) state.signatures = {};
      state.signatures[docType + '_' + refId] = { img: c.toDataURL('image/png'), date: '2026-11-28 ' + new Date().toTimeString().slice(0, 5) };
      logAudit('توقيع إلكتروني (E-Signature)', `${docType} #${refId}`, 'تم توقيع المستند إلكترونيًا وحفظه للطباعة', 'متوسط');
      saveState(); closeModal(); showToast('تم اعتماد التوقيع الإلكتروني بنجاح'); renderApp();
    };

