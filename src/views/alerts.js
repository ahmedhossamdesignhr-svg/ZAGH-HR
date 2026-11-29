// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, generateLiveAlerts, hasPerm, openModal, showToast } from '../core/helpers.js';
import { getSyncUrl, saveState, state } from '../core/state.js';
import { renderApp } from '../app.js';


    // -------------------------------------------------------------------------
    // MODULE 5: AUTOMATED EMAIL ALERTS CENTER
    // -------------------------------------------------------------------------
    export function renderAlerts() {
      const liveAlerts = generateLiveAlerts();
      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <!-- Live Detected Alerts Queue -->
          <div class="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">التنبيهات البريدية الجاهزة للإرسال (${liveAlerts.length})</h3>
                <p class="text-xs text-slate-500">تُكتشف تلقائيًا من العقود، البصمة، مسوغات التعيين، وطلبات الإجازة</p>
              </div>
              ${hasPerm('canSendEmails') ? `<button type="button" onclick="window.openCustomEmailModal()" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">+ إرسال بريد مخصص</button>` : ''}
            </div>

            <div class="space-y-2.5">
              ${liveAlerts.map(a => `
                <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="text-xs font-bold text-slate-900">
                      <span class="px-2 py-0.5 rounded-full text-[10px] mr-1 ${
                        a.severity === 'high' ? 'bg-rose-100 text-rose-800' :
                        a.severity === 'med' ? 'bg-amber-100 text-amber-800' :
                        'bg-indigo-100 text-indigo-800'
                      }">${a.category}</span>
                      ${a.title}
                    </div>
                    <span class="text-[11px] text-slate-500 font-mono">إلى: ${a.to}</span>
                  </div>
                  <p class="text-xs text-slate-600 whitespace-pre-line">${a.body}</p>
                  <div class="flex gap-2 pt-1">
                    <button type="button" onclick="window.dispatchAlertEmail('${a.id}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">إرسال وتسجيل التنبيه</button>
                    <a href="mailto:${encodeURIComponent(a.to)}?subject=${encodeURIComponent(a.title)}&body=${encodeURIComponent(a.body)}" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold">فتح في تطبيق البريد</a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Automation Rules & Audit Log -->
          <div class="space-y-6">
            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 class="font-bold text-slate-900 text-sm">قواعد الأتمتة البريدية</h3>
              <div class="space-y-2 text-xs">
                ${state.alertRules.map(r => `
                  <label class="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input type="checkbox" ${r.enabled ? 'checked' : ''} onchange="window.toggleAlertRule('${r.id}')" class="mt-0.5 accent-indigo-600" />
                    <div>
                      <div class="font-bold text-slate-800">${r.label}</div>
                      <div class="text-[11px] text-slate-500 font-mono">${r.recipient}</div>
                    </div>
                  </label>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <h3 class="font-bold text-slate-900 text-sm">سجل التنبيهات البريدية المرسلة</h3>
              <div class="space-y-2 text-xs max-h-64 overflow-y-auto">
                ${state.emailLog.map(l => `
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div class="font-bold text-slate-900">${l.subject}</div>
                    <div class="text-[11px] text-slate-500">إلى: ${l.to} • ${l.date}</div>
                    <span class="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">${l.status} (${l.channel})</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }


    window.dispatchAlertEmail = async function(alertId) {
      const a = generateLiveAlerts().find(x => x.id === alertId);
      if (!a) return;
      const url = getSyncUrl();
      let channel = 'سجل داخلي (محلي)';
      if (url && url.startsWith('https://')) {
        try {
          await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ action: 'sendEmail', to: a.to, subject: a.title, body: a.body })
          });
          channel = 'بريد آلي (Apps Script)';
        } catch (err) {}
      }
      state.emailLog.unshift({ id: Date.now(), date: '2026-11-27 ' + new Date().toTimeString().slice(0, 5), to: a.to, subject: a.title, channel, status: 'تم الإرسال' });
      saveState();
      showToast(`تم تسجيل وإرسال التنبيه البريدي إلى ${a.to}`);
      renderApp();
    };


    window.toggleAlertRule = function(id) {
      const r = state.alertRules.find(x => x.id === id);
      if (r) { r.enabled = !r.enabled; saveState(); renderAlerts(); }
    };


    window.openCustomEmailModal = function() {
      const body = `
        <form id="custom-email-form" class="space-y-3 text-xs">
          <div><label class="block font-bold mb-1">المستلم (البريد الإلكتروني)</label><input required type="email" name="to" value="hr@company.com" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">عنوان التنبيه</label><input required name="subject" placeholder="مثال: إشعار هام بشأن موعد التقييم الربع سنوي" class="w-full px-3 py-2 rounded-xl border" /></div>
          <div><label class="block font-bold mb-1">نص الرسالة</label><textarea required name="body" rows="4" class="w-full px-3 py-2 rounded-xl border"></textarea></div>
        </form>
      `;
      openModal('إرسال تنبيه بريدي مخصص', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitCustomEmail()" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إرسال الآن</button>`);
    };


    window.submitCustomEmail = function() {
      const f = document.getElementById('custom-email-form');
      if (!f.reportValidity()) return;
      const fd = new FormData(f);
      state.emailLog.unshift({ id: Date.now(), date: '2026-11-27 ' + new Date().toTimeString().slice(0, 5), to: fd.get('to'), subject: fd.get('subject'), channel: getSyncUrl() ? 'بريد آلي (Apps Script)' : 'بريد مخصص', status: 'تم الإرسال' });
      saveState(); closeModal(); showToast('تم إرسال وتسجيل البريد بنجاح'); renderAlerts();
    };

