// Auto-migrated from the original monolithic index.html <script> block.
import { GAS_ENTERPRISE_CODE, SUPABASE_SQL_SCHEMA } from './gasTemplate.js';
import { SYNC_URL_KEY } from '../core/constants.js';
import { closeModal, logAudit, openModal, showToast } from '../core/helpers.js';
import { getSyncUrl, pushToCloud, saveState, state, updateSyncDot } from '../core/state.js';


    window.setSyncModalTab = function(t) { state.syncModalTab = t; window.openSyncModal(); };


    window.openSyncModal = function() {
      const tab = state.syncModalTab || 'gas';
      const sb = state.supabaseCfg || { url: '', anonKey: '', table: 'zagh_hr_state' };
      const body = `
        <div class="space-y-3 text-xs">
          <div class="flex gap-2 border-b pb-2.5">
            <button type="button" onclick="window.setSyncModalTab('gas')" class="px-3.5 py-1.5 rounded-xl font-bold ${tab === 'gas' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}">Google Sheets + MailApp</button>
            <button type="button" onclick="window.setSyncModalTab('supabase')" class="px-3.5 py-1.5 rounded-xl font-bold ${tab === 'supabase' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">Supabase PostgreSQL + RLS + SHA-256</button>
          </div>
          ${tab === 'gas' ? `
            <div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900">اربط التطبيق برابط <strong>Google Apps Script</strong> لتفعيل المزامنة السحابية لـ Google Sites + إرسال التنبيهات البريدية الحقيقية عبر <code>MailApp.sendEmail</code>.</div>
            <input id="sync-url-inp" type="url" dir="ltr" value="${getSyncUrl()}" placeholder="https://script.google.com/macros/s/.../exec" class="w-full px-3 py-2 rounded-xl border font-mono text-left" />
            <div class="flex gap-2">
              <button type="button" onclick="window.saveSyncUrl()" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white font-bold">حفظ الرابط</button>
              <button type="button" onclick="window.copyGas()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold">نسخ كود Apps Script</button>
            </div>
            <pre id="gas-pre" dir="ltr" class="p-3 rounded-xl bg-slate-900 text-emerald-300 text-[11px] overflow-x-auto text-left max-h-48">${GAS_ENTERPRISE_CODE}</pre>
          ` : `
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
              ربط مباشر بقاعدة بيانات <strong>Supabase (PostgreSQL)</strong> مع صلاحيات أمان السيرفر <strong>RLS</strong> وتشفير كلمات المرور بخوارزمية <strong>SHA-256</strong>.
            </div>
            <div class="grid grid-cols-1 gap-2">
              <div><label class="block font-bold mb-1">Supabase Project URL</label><input id="sb-url-inp" type="url" dir="ltr" value="${sb.url}" placeholder="https://xyzcompany.supabase.co" class="w-full px-3 py-2 rounded-xl border font-mono text-left" /></div>
              <div><label class="block font-bold mb-1">Supabase Anon Public Key</label><input id="sb-key-inp" type="password" dir="ltr" value="${sb.anonKey}" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..." class="w-full px-3 py-2 rounded-xl border font-mono text-left" /></div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="window.saveSupabaseCfg()" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold">حفظ ومزامنة مع Supabase</button>
              <button type="button" onclick="window.hashAllUserPasswords()" class="px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold">تفعيل تشفير SHA-256</button>
              <button type="button" onclick="window.copySupabaseSQL()" class="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-bold">نسخ كود SQL (RLS)</button>
            </div>
            <pre id="sb-sql-pre" dir="ltr" class="p-3 rounded-xl bg-slate-900 text-cyan-300 text-[11px] overflow-x-auto text-left">${SUPABASE_SQL_SCHEMA}</pre>
          `}
        </div>
      `;
      openModal('مركز قواعد البيانات السحابية والأمان — ZAGH HR', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق</button>`);
    };


    window.saveSupabaseCfg = async function() {
      const url = (document.getElementById('sb-url-inp').value || '').trim().replace(/\/$/, '');
      const key = (document.getElementById('sb-key-inp').value || '').trim();
      if (!url.startsWith('https://') || !key) { showToast('يرجى إدخال Supabase URL و Anon Key بشكل صحيح', 'error'); return; }
      state.supabaseCfg = { url, anonKey: key, table: 'zagh_hr_state' };
      saveState();
      try {
        const res = await fetch(`${url}/rest/v1/zagh_hr_state`, {
          method: 'POST',
          headers: { 'apikey': key, 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates' },
          body: JSON.stringify({ id: 'main', payload: state, updated_at: new Date().toISOString() })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        updateSyncDot('ok');
        logAudit('ربط قاعدة بيانات Supabase', 'PostgreSQL + RLS', 'تمت المزامنة السحابية بنجاح', 'عالي');
        showToast('تم الاتصال بقاعدة بيانات Supabase ومزامنة البيانات بنجاح');
        closeModal();
      } catch (e) {
        showToast('تم حفظ إعدادات Supabase (تأكد من تنفيذ كود SQL في مشروعك)', 'warning');
      }
    };


    window.copySupabaseSQL = function() {
      const el = document.getElementById('sb-sql-pre');
      if (el && navigator.clipboard) navigator.clipboard.writeText(el.textContent).then(() => showToast('تم نسخ كود PostgreSQL + RLS'));
    };


    window.hashAllUserPasswords = async function() {
      if (!window.crypto || !window.crypto.subtle) { showToast('التشفير متاح عبر HTTPS', 'warning'); return; }
      for (const u of (state.users || [])) {
        if (!u.passHash) {
          const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(u.password || '123456')));
          u.passHash = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
      }
      logAudit('تفعيل تشفير SHA-256', `${state.users.length} حسابات`, 'تم توليد بصمات تشفير SHA-256 لجميع كلمات المرور', 'عالي');
      saveState();
      showToast('تم تفعيل تشفير SHA-256 لجميع حسابات المستخدمين وتوثيقه في سجل التدقيق');
    };


    window.saveSyncUrl = function() {
      const val = (document.getElementById('sync-url-inp').value || '').trim();
      if (!val.startsWith('https://')) { showToast('يرجى إدخال رابط https:// صحيح', 'error'); return; }
      try { localStorage.setItem(SYNC_URL_KEY, val); } catch (e) {}
      updateSyncDot('ok'); pushToCloud(); closeModal(); showToast('تم حفظ رابط المزامنة والبريد');
    };


    window.copyGas = function() {
      const txt = document.getElementById('gas-pre').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast('تم نسخ كود الربط والبريد'));
    };

