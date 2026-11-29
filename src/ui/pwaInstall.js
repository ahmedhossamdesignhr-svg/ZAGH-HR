// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, openModal, showToast } from '../core/helpers.js';


    // PWA Installable Package Center
    export let deferredInstallPrompt = null;

    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });


    window.openPWAModal = function() {
      const body = `
        <div class="space-y-4 text-xs">
          <div class="p-4 rounded-2xl bg-[#06111e] text-white space-y-1.5 border border-amber-500/30">
            <div class="font-extrabold text-amber-400 text-sm">حزمة تطبيق الموبايل (ZAGH HR PWA)</div>
            <p class="text-slate-300 leading-relaxed">يمكن تثبيت النظام كتطبيق مستقل بملء الشاشة على هواتف Android و iPhone وأجهزة الكمبيوتر مع أيقونة ZAGH HR.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button type="button" onclick="window.downloadPWAManifest()" class="px-3.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">تحميل ملف manifest.json</button>
            <button type="button" onclick="window.downloadPWASW()" class="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold">تحميل ملف sw.js (Service Worker)</button>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-slate-700">
            <div class="font-bold text-slate-900">خطوات التثبيت السريع على الهواتف:</div>
            <ol class="list-decimal list-inside space-y-1">
              <li>ارفع ملف التطبيق مع <code>manifest.json</code> و<code>sw.js</code> على استضافة HTTPS (مثل Netlify Drop أو GitHub Pages).</li>
              <li>افتح الرابط من Chrome (أندرويد) أو Safari (آيفون).</li>
              <li>اضغط <strong>إضافة إلى الشاشة الرئيسية / Install App</strong> ليعمل ZAGH HR كتطبيق أصلي بملء الشاشة.</li>
            </ol>
          </div>
        </div>
      `;
      openModal('تثبيت ZAGH HR كتطبيق موبايل (PWA)', body, `${deferredInstallPrompt ? '<button type="button" onclick="window.triggerNativePWA()" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">تثبيت مباشر الآن</button>' : ''}<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إغلاق</button>`);
    };


    window.triggerNativePWA = async function() {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
      closeModal();
    };


    window.downloadPWAManifest = function() {
      const mf = {
        name: 'ZAGH HR — نظام إدارة الموارد البشرية',
        short_name: 'ZAGH HR',
        start_url: './index.html',
        display: 'standalone',
        background_color: '#06111e',
        theme_color: '#06111e',
        dir: 'rtl',
        lang: 'ar'
      };
      const blob = new Blob([JSON.stringify(mf, null, 2)], { type: 'application/json' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'manifest.json'; a.click(); URL.revokeObjectURL(u);
      showToast('تم تحميل ملف manifest.json');
    };


    window.downloadPWASW = function() {
      const sw = "self.addEventListener('install', e => self.skipWaiting()); self.addEventListener('fetch', e => e.respondWith(fetch(e.request).catch(() => caches.match(e.request))));";
      const blob = new Blob([sw], { type: 'application/javascript' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'sw.js'; a.click(); URL.revokeObjectURL(u);
      showToast('تم تحميل ملف sw.js');
    };

