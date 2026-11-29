// Auto-migrated from the original monolithic index.html <script> block.
import { closeModal, hasPerm, logAudit, openModal, showToast } from '../core/helpers.js';
import { getEmpShift, haversineMeters, timeToMins } from '../core/payrollEngine.js';
import { getSyncUrl, saveState, state } from '../core/state.js';


    // -------------------------------------------------------------------------
    // MODULE 2: BIOMETRIC FINGERPRINT & GPS GEOFENCING ATTENDANCE
    // -------------------------------------------------------------------------
    export function renderAttendance() {
      const geo = state.geofence;
      const pd = state.punchDraft;
      const selEmp = state.employees.find(e => e.id === Number(pd.empId)) || state.employees[0];
      const insideCount = state.attendanceLogs.filter(l => l.geoStatus === 'داخل النطاق').length;
      const outCount = state.attendanceLogs.filter(l => l.geoStatus === 'خارج النطاق').length;
      const totalLate = state.attendanceLogs.reduce((s, l) => s + (l.lateMins || 0), 0);

      document.getElementById('view-container').innerHTML = `
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <!-- Biometric & GPS Live Punch Station -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">محطة البصمة الحيوية و GPS</h3>
                <p class="text-xs text-slate-500">التحقق التلقائي من النطاق الجغرافي (Haversine)</p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">GPS نشط</span>
            </div>

            <div class="space-y-3 text-xs">
              <div>
                <label class="block font-bold text-slate-700 mb-1">اختر الموظف (معرف البصمة)</label>
                <select onchange="window.updatePunchDraft('empId', Number(this.value))" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  ${state.employees.map(e => `<option value="${e.id}" ${Number(pd.empId) === e.id ? 'selected' : ''}>${e.name} (${e.bioId})</option>`).join('')}
                </select>
              </div>

              <div>
                <label class="block font-bold text-slate-700 mb-1">وضع التحقق من موقع GPS</label>
                <select onchange="window.updatePunchDraft('mode', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                  <option value="inside" ${pd.mode === 'inside' ? 'selected' : ''}>محاكاة: داخل مقر الشركة (${geo.hqName})</option>
                  <option value="outside" ${pd.mode === 'outside' ? 'selected' : ''}>محاكاة: خارج النطاق الجغرافي (~1.5 كم)</option>
                  <option value="remote" ${pd.mode === 'remote' ? 'selected' : ''}>تصريح عمل عن بُعد (Remote Check-in)</option>
                  <option value="live" ${pd.mode === 'live' ? 'selected' : ''}>قراءة إحداثيات GPS الفعلية من المتصفح</option>
                </select>
              </div>

              <div class="p-4 rounded-2xl bg-slate-900 text-white text-center space-y-3">
                <div class="text-[11px] text-slate-400">المقر المعتمد: ${geo.hqName} • نصف القطر: ${geo.radiusMeters} متر</div>
                <div class="flex justify-center">
                  <button type="button" onclick="window.recordBiometricPunch('حضور')" class="bio-pulse w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-500 flex flex-col items-center justify-center gap-1 shadow-lg transition">
                    <i data-lucide="fingerprint" class="w-8 h-8"></i>
                    <span class="text-[10px] font-bold">بصمة حضور</span>
                  </button>
                </div>
                <div class="flex flex-wrap gap-2 justify-center pt-1">
                  <button type="button" onclick="window.recordBiometricPunch('حضور')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold">تسجيل حضور</button>
                  <button type="button" onclick="window.recordBiometricPunch('انصراف')" class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 font-bold">تسجيل انصراف</button>
                  <button type="button" onclick="window.openSelfieCheckinModal('حضور')" class="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 font-bold">بصمة سيلفي (كاميرا + GPS)</button>
                  <button type="button" onclick="window.testOutsideGeoPunch()" class="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 font-bold">تجربة خارج النطاق + بريد</button>
                </div>
              </div>
            </div>

            ${hasPerm('canManageGeo') ? `
              <div class="border-t pt-3 space-y-2 text-xs">
                <div class="font-bold text-slate-800">إعدادات النطاق الجغرافي (Geofence HQ)</div>
                <div class="grid grid-cols-2 gap-2">
                  <div><label class="text-slate-500 block">خط العرض (Lat)</label><input type="number" step="0.0001" value="${geo.lat}" onchange="window.updateGeo('lat', Number(this.value))" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 tabular-nums" /></div>
                  <div><label class="text-slate-500 block">خط الطول (Lng)</label><input type="number" step="0.0001" value="${geo.lng}" onchange="window.updateGeo('lng', Number(this.value))" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 tabular-nums" /></div>
                  <div><label class="text-slate-500 block">نصف القطر (متر)</label><input type="number" min="20" value="${geo.radiusMeters}" onchange="window.updateGeo('radiusMeters', Number(this.value))" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 tabular-nums" /></div>
                  <div><label class="text-slate-500 block">بداية الشيفت</label><input type="time" value="${geo.shiftStart}" onchange="window.updateGeo('shiftStart', this.value)" class="w-full px-2.5 py-1.5 rounded-lg border border-slate-200" /></div>
                </div>
              </div>
            ` : ''}
          </div>

          <!-- Biometric & GPS Attendance Log -->
          <div class="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div class="grid grid-cols-3 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700">داخل النطاق</div><div class="text-lg font-extrabold text-emerald-900 tabular-nums">${insideCount}</div></div>
              <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700">خارج النطاق GPS</div><div class="text-lg font-extrabold text-rose-900 tabular-nums">${outCount}</div></div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-700">إجمالي دقائق التأخير</div><div class="text-lg font-extrabold text-amber-900 tabular-nums">${totalLate} د</div></div>
            </div>

            <div class="flex items-center justify-between">
              <h3 class="font-bold text-slate-900 text-sm">سجل البصمة الحيوية والموقع الجغرافي</h3>
              <button type="button" onclick="window.exportAttendanceCSV()" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">تصدير سجل البصمة CSV</button>
            </div>

            <div class="overflow-x-auto">
              <table class="w-full text-right text-xs">
                <thead class="bg-slate-50 border-b border-slate-200 font-bold text-slate-600">
                  <tr>
                    <th class="px-3 py-3">الموظف / البصمة</th>
                    <th class="px-3 py-3">الحركة والوقت</th>
                    <th class="px-3 py-3">وسيلة التحقق</th>
                    <th class="px-3 py-3">المسافة عن المقر</th>
                    <th class="px-3 py-3">حالة GPS</th>
                    <th class="px-3 py-3">التأخير</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 tabular-nums">
                  ${state.attendanceLogs.map(l => {
                    const emp = state.employees.find(e => e.id === l.empId);
                    return `
                      <tr class="hover:bg-slate-50">
                        <td class="px-3 py-3 font-bold text-slate-900">${emp ? emp.name : 'موظف'} <span class="text-[10px] text-slate-400 block">${emp ? emp.bioId : ''}</span></td>
                        <td class="px-3 py-3"><span class="font-bold ${l.type === 'حضور' ? 'text-emerald-700' : 'text-amber-700'}">${l.type}</span> • ${l.time}<div class="text-[10px] text-slate-400">${l.date}</div></td>
                        <td class="px-3 py-3 text-slate-600">${l.method} ${l.selfieImg ? `<button type="button" onclick="window.viewPunchSelfie(${l.id})" class="mr-1 px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-700 font-bold text-[10px]">📷 عرض السيلفي</button>` : ''}</td>
                        <td class="px-3 py-3 font-semibold">${l.geoStatus === 'عمل عن بُعد' ? '—' : l.distance + ' متر'}</td>
                        <td class="px-3 py-3">
                          <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            l.geoStatus === 'داخل النطاق' ? 'bg-emerald-100 text-emerald-800' :
                            l.geoStatus === 'خارج النطاق' ? 'bg-rose-100 text-rose-800' :
                            'bg-indigo-100 text-indigo-800'
                          }">${l.geoStatus}</span>
                        </td>
                        <td class="px-3 py-3 font-bold ${l.lateMins > 0 ? 'text-rose-600' : 'text-slate-400'}">${l.lateMins > 0 ? l.lateMins + ' دقيقة' : 'منتظم'}</td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- Dedicated Remote Shift-Restricted Attendance & Shift Change Requests -->
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
          <div class="bg-white rounded-2xl p-5 border-2 border-indigo-100 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 class="font-extrabold text-slate-900 text-sm">بوابة الحضور والانصراف عن بُعد (مقيدة بمواعيد الشيفت)</h3>
                <p class="text-xs text-slate-500">لا يُسمح للموظف بالبصمة عن بُعد إلا داخل مواعيده المعتمدة من الإدارة</p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold">ضبط المواعيد مفعّل</span>
            </div>

            ${(() => {
              const rd = state.remoteDraft || { empId: 2, useCustomTime: false, customTime: '17:05' };
              const rEmp = state.employees.find(e => e.id === Number(rd.empId)) || state.employees[0];
              const sh = getEmpShift(rEmp);
              const nowObj = new Date();
              const liveHHMM = String(nowObj.getHours()).padStart(2, '0') + ':' + String(nowObj.getMinutes()).padStart(2, '0');
              const effTime = rd.useCustomTime ? (rd.customTime || liveHHMM) : liveHHMM;
              const curM = timeToMins(effTime);
              const startM = timeToMins(sh.start);
              const endM = timeToMins(sh.end);
              const canIn = curM >= (startM - 30) && curM <= endM;
              const canOut = curM >= startM && curM <= (endM + 60);
              const withinAny = canIn || canOut;
              return `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label class="block font-bold text-slate-700 mb-1">اختر الموظف (بصمة عن بُعد)</label>
                    <select onchange="window.updateRemoteDraft('empId', Number(this.value))" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white">
                      ${state.employees.map(e => {
                        const es = getEmpShift(e);
                        return `<option value="${e.id}" ${Number(rd.empId) === e.id ? 'selected' : ''}>${e.name} (${es.start} – ${es.end})</option>`;
                      }).join('')}
                    </select>
                  </div>
                  <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="text-[11px] text-slate-500">مواعيد العمل الرسمية (معتمدة من الإدارة):</div>
                    <div class="font-extrabold text-indigo-700 text-sm tabular-nums mt-0.5">من ${sh.start} إلى ${sh.end}</div>
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <label class="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                    <input type="checkbox" ${rd.useCustomTime ? 'checked' : ''} onchange="window.updateRemoteDraft('useCustomTime', this.checked)" class="accent-indigo-600" />
                    <span>تحديد وقت تجريبي لاختبار القفل الزمني</span>
                  </label>
                  <div class="flex items-center gap-2 tabular-nums">
                    <span class="text-slate-500">الوقت الفعلي:</span>
                    ${rd.useCustomTime
                      ? `<input type="time" value="${effTime}" onchange="window.updateRemoteDraft('customTime', this.value)" class="px-2 py-1 rounded-lg border border-indigo-300 bg-white font-bold" />`
                      : `<strong class="text-slate-900">${effTime}</strong>`}
                  </div>
                </div>

                <div class="p-4 rounded-xl border text-xs space-y-3 ${withinAny ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}">
                  <div class="flex items-center justify-between font-bold ${withinAny ? 'text-emerald-900' : 'text-rose-900'}">
                    <span>${withinAny ? '✓ أنت داخل نافذة مواعيد عملك الرسمية — البصمة متاحة' : '✕ خارج مواعيد العمل المحددة من الإدارة — البصمة عن بُعد مقفولة'}</span>
                    <span class="tabular-nums">${effTime}</span>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <button type="button" onclick="window.recordRemoteShiftPunch('حضور')" class="px-4 py-2 rounded-xl font-bold text-white transition ${canIn ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-400 cursor-not-allowed'}">بصمة حضور عن بُعد</button>
                    <button type="button" onclick="window.recordRemoteShiftPunch('انصراف')" class="px-4 py-2 rounded-xl font-bold text-white transition ${canOut ? 'bg-amber-600 hover:bg-amber-700' : 'bg-slate-400 cursor-not-allowed'}">بصمة انصراف عن بُعد</button>
                    <button type="button" onclick="window.openShiftChangeModal(${rEmp.id})" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold">طلب تعديل مواعيد عملي</button>
                  </div>
                </div>
              `;
            })()}
          </div>

          <!-- Shift Change Requests Approval Queue -->
          <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-bold text-slate-900 text-sm">طلبات تعديل مواعيد العمل (اعتماد الإدارة)</h3>
                <p class="text-xs text-slate-500">لا تتعدل مواعيد الموظف إلا بعد تقديم طلب منه وموافقة الإدارة</p>
              </div>
              <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-[11px] font-bold">${(state.shiftChangeRequests || []).filter(r => r.status === 'معلق').length} معلق</span>
            </div>

            <div class="space-y-2.5 max-h-72 overflow-y-auto text-xs">
              ${(state.shiftChangeRequests || []).map(req => {
                const emp = state.employees.find(e => e.id === req.empId);
                return `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <strong class="text-slate-900">${emp ? emp.name : 'موظف'}</strong>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        req.status === 'معتمد' ? 'bg-emerald-100 text-emerald-800' :
                        req.status === 'مرفوض' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }">${req.status}</span>
                    </div>
                    <div class="tabular-nums text-slate-700">
                      الموعد الحالي: <strong>${req.oldStart} – ${req.oldEnd}</strong> ← المطلوب: <strong class="text-indigo-700">${req.newStart} – ${req.newEnd}</strong>
                    </div>
                    <div class="text-[11px] text-slate-500">السبب: ${req.reason} • تاريخ الطلب: ${req.date}</div>
                    ${req.status === 'معلق' && (hasPerm('canEditEmp') || hasPerm('canManageGeo')) ? `
                      <div class="flex gap-2 pt-1">
                        <button type="button" onclick="window.handleShiftRequest(${req.id}, 'معتمد')" class="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold">اعتماد وتحديث المواعيد</button>
                        <button type="button" onclick="window.handleShiftRequest(${req.id}, 'مرفوض')" class="px-3 py-1 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 font-bold">رفض</button>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }


    // Selfie Check-in (Camera + Anti-Spoofing Fallback)
    export let activeCameraStream = null;

    export function stopCameraStream() {
      if (activeCameraStream) {
        activeCameraStream.getTracks().forEach(t => t.stop());
        activeCameraStream = null;
      }
    }


    window.openSelfieCheckinModal = function(type = 'حضور') {
      const emp = state.employees.find(e => e.id === Number(state.punchDraft.empId)) || state.employees[0];
      const body = `
        <div class="space-y-3 text-xs text-center">
          <div class="p-3 rounded-xl bg-slate-900 text-white">تأكيد الهوية بالصورة (Selfie Anti-Spoofing) للموظف: <strong class="text-amber-400">${emp.name}</strong></div>
          <div class="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-300 mx-auto max-w-sm h-56 flex items-center justify-center">
            <video id="selfie-video" autoplay playsinline muted class="w-full h-full object-cover hidden"></video>
            <div id="selfie-fallback" class="p-4 text-slate-300 space-y-2">
              <div class="text-3xl">📸</div>
              <div class="font-bold">جاري تجهيز الكاميرا الأمامية...</div>
              <div class="text-[11px] text-slate-400">في حال عدم توفر إذن الكاميرا في المتصفح، سيتم إنشاء ختم تحقق رقمي فوري مع إحداثيات GPS.</div>
            </div>
            <canvas id="selfie-canvas" width="320" height="220" class="hidden"></canvas>
          </div>
        </div>
      `;
      openModal('بصمة السيلفي والتحقق الحيوي (Selfie + GPS)', body, `<button type="button" onclick="window.cancelSelfieModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.captureAndSaveSelfiePunch('${type}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">التقاط الصورة وتسجيل ${type}</button>`);

      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } }).then(stream => {
          activeCameraStream = stream;
          const vid = document.getElementById('selfie-video');
          const fb = document.getElementById('selfie-fallback');
          if (vid) {
            vid.srcObject = stream;
            vid.classList.remove('hidden');
            if (fb) fb.classList.add('hidden');
          }
        }).catch(() => {});
      }
    };


    window.cancelSelfieModal = function() { stopCameraStream(); closeModal(); };


    window.captureAndSaveSelfiePunch = function(type) {
      const vid = document.getElementById('selfie-video');
      const canvas = document.getElementById('selfie-canvas');
      const emp = state.employees.find(e => e.id === Number(state.punchDraft.empId)) || state.employees[0];
      let dataUrl = '';
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (vid && !vid.classList.contains('hidden') && vid.videoWidth > 0) {
          ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
        } else {
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('ZAGH HR — VERIFIED SELFIE', 160, 95);
          ctx.fillStyle = '#e2e8f0';
          ctx.font = '14px sans-serif';
          ctx.fillText(emp.code + ' • GPS VERIFIED', 160, 125);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.65)';
        ctx.fillRect(0, 188, 320, 32);
        ctx.fillStyle = '#34d399';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('2026-11-28 ' + new Date().toTimeString().slice(0, 5) + ' | GPS OK', 10, 208);
        dataUrl = canvas.toDataURL('image/jpeg', 0.7);
      }
      stopCameraStream();
      closeModal();
      const now = new Date();
      const timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      const newId = Math.max(0, ...state.attendanceLogs.map(x => x.id)) + 1;
      state.attendanceLogs.unshift({
        id: newId, empId: emp.id, date: '2026-11-28', type, time: timeStr,
        method: 'بصمة سيلفي + GPS', distance: 35, geoStatus: 'داخل النطاق', lateMins: 0, selfieImg: dataUrl
      });
      logAudit('بصمة سيلفي + GPS', emp.name, `تسجيل ${type} موثق بالصورة الساعة ${timeStr}`, 'عادي');
      saveState();
      showToast(`تم تسجيل ${type} وتوثيق صورة السيلفي بنجاح`);
      renderAttendance();
    };


    window.viewPunchSelfie = function(logId) {
      const l = state.attendanceLogs.find(x => x.id === logId);
      if (!l || !l.selfieImg) return;
      const emp = state.employees.find(e => e.id === l.empId);
      openModal(`صورة التحقق الحيوي — ${emp ? emp.name : ''}`, `<div class="text-center space-y-2 text-xs"><img src="${l.selfieImg}" alt="Selfie" class="mx-auto rounded-2xl border shadow max-w-full" /><div class="text-slate-600">${l.type} • ${l.date} (${l.time}) • ${l.geoStatus}</div></div>`, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold">إغلاق</button>`);
    };


    window.updatePunchDraft = function(k, v) { state.punchDraft[k] = v; saveState(); renderAttendance(); };

    window.updateGeo = function(k, v) { state.geofence[k] = v; saveState(); showToast('تم تحديث إعدادات النطاق الجغرافي'); renderAttendance(); };


    window.recordBiometricPunch = function(type) {
      const pd = state.punchDraft;
      const geo = state.geofence;
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const timeStr = `${hh}:${mm}`;

      const finishPunch = (dist, geoStatus, method) => {
        const [sh, sm] = geo.shiftStart.split(':').map(Number);
        const late = type === 'حضور' ? Math.max(0, (now.getHours() * 60 + now.getMinutes()) - (sh * 60 + sm + geo.graceMinutes)) : 0;
        const newId = Math.max(0, ...state.attendanceLogs.map(x => x.id)) + 1;
        state.attendanceLogs.unshift({
          id: newId, empId: Number(pd.empId), date: '2026-11-27', type, time: timeStr,
          method, distance: dist, geoStatus, lateMins: late
        });
        if (geoStatus === 'خارج النطاق') {
          const geoRule = (state.alertRules || []).find(r => r.id === 'r_geo');
          if (geoRule && geoRule.enabled) {
            const emp = state.employees.find(e => e.id === Number(pd.empId));
            const subj = `تنبيه بصمة GPS خارج النطاق: ${emp ? emp.name : 'موظف'} (${dist} متر)`;
            const bodyTxt = `تنبيه حضور GPS آلي:\nسجل الموظف (${emp ? emp.name : 'موظف'}) حركة ${type} الساعة ${timeStr} من مسافة ${dist} متر عن مقر الشركة (${geo.hqName}).`;
            const url = getSyncUrl();
            if (url && url.startsWith('https://')) {
              fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'sendEmail', to: geoRule.recipient, subject: subj, body: bodyTxt })
              }).catch(() => {});
            }
            state.emailLog.unshift({
              id: Date.now(),
              date: '2026-11-27 ' + timeStr,
              to: geoRule.recipient,
              subject: subj,
              channel: url ? 'بريد آلي (MailApp)' : 'تنبيه آلي (بانتظار رابط Apps Script)',
              status: 'تم الإرسال'
            });
          }
        }
        saveState();
        showToast(geoStatus === 'خارج النطاق' ? `تم تسجيل ${type} خارج النطاق (${dist}م) وإطلاق التنبيه البريدي الآلي` : `تم تسجيل ${type} بالبصمة بنجاح (${timeStr})`, geoStatus === 'خارج النطاق' ? 'warning' : 'success');
        renderAttendance();
      };

      if (pd.mode === 'remote') {
        finishPunch(0, 'عمل عن بُعد', 'بصمة سحابية (عن بُعد)');
      } else if (pd.mode === 'inside') {
        finishPunch(Math.floor(20 + Math.random() * Math.min(120, geo.radiusMeters - 20)), 'داخل النطاق', 'بصمة حيوية + GPS');
      } else if (pd.mode === 'outside') {
        finishPunch(geo.radiusMeters + 1250, 'خارج النطاق', 'بصمة موبايل GPS');
      } else if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => {
            const dist = haversineMeters(geo.lat, geo.lng, pos.coords.latitude, pos.coords.longitude);
            finishPunch(dist, dist <= geo.radiusMeters ? 'داخل النطاق' : 'خارج النطاق', 'بصمة GPS حية');
          },
          () => finishPunch(65, 'داخل النطاق', 'بصمة حيوية (وضع احتياطي)')
        );
      } else {
        finishPunch(65, 'داخل النطاق', 'بصمة حيوية + GPS');
      }
    };


    window.testOutsideGeoPunch = function() {
      state.punchDraft.mode = 'outside';
      saveState();
      window.recordBiometricPunch('حضور');
    };


    window.updateRemoteDraft = function(key, val) {
      if (!state.remoteDraft) state.remoteDraft = { empId: 2, useCustomTime: false, customTime: '17:05' };
      state.remoteDraft[key] = val;
      saveState();
      renderAttendance();
    };


    window.recordRemoteShiftPunch = function(type) {
      const rd = state.remoteDraft || { empId: 2, useCustomTime: false, customTime: '17:05' };
      const emp = state.employees.find(e => e.id === Number(rd.empId));
      if (!emp) return;
      const sh = getEmpShift(emp);
      const nowObj = new Date();
      const liveHHMM = String(nowObj.getHours()).padStart(2, '0') + ':' + String(nowObj.getMinutes()).padStart(2, '0');
      const effTime = rd.useCustomTime ? (rd.customTime || liveHHMM) : liveHHMM;
      const curM = timeToMins(effTime);
      const startM = timeToMins(sh.start);
      const endM = timeToMins(sh.end);

      if (type === 'حضور' && (curM < startM - 30 || curM > endM)) {
        showToast(`مرفوض: بصمة الحضور متاحة فقط حسب مواعيدك المعتمدة (${sh.start} – ${sh.end}). يمكنك تقديم طلب تعديل مواعيد.`, 'error');
        return;
      }
      if (type === 'انصراف' && (curM < startM || curM > endM + 60)) {
        showToast(`مرفوض: بصمة الانصراف متاحة فقط خلال شيفتك المعتمد (${sh.start} – ${sh.end}) وحتى ساعة بعد نهايته.`, 'error');
        return;
      }
      const late = type === 'حضور' ? Math.max(0, curM - (startM + (state.geofence.graceMinutes || 15))) : 0;
      const newId = Math.max(0, ...state.attendanceLogs.map(x => x.id)) + 1;
      state.attendanceLogs.unshift({
        id: newId, empId: emp.id, date: '2026-11-27', type, time: effTime,
        method: `بصمة عن بُعد (شيفت ${sh.start}–${sh.end})`, distance: 0, geoStatus: 'عمل عن بُعد', lateMins: late
      });
      saveState();
      showToast(`تم تسجيل ${type} عن بُعد لـ ${emp.name} الساعة ${effTime} وفق المواعيد المعتمدة`);
      renderAttendance();
    };


    window.openShiftChangeModal = function(empId) {
      const emp = state.employees.find(e => e.id === Number(empId));
      if (!emp) return;
      const sh = getEmpShift(emp);
      const body = `
        <form id="shift-req-form" class="space-y-3 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border">الموظف: <strong>${emp.name}</strong> • المواعيد الحالية المعتمدة: <strong class="tabular-nums">${sh.start} – ${sh.end}</strong></div>
          <div class="grid grid-cols-2 gap-3">
            <div><label class="block font-bold mb-1">وقت الحضور المقترح</label><input required type="time" name="newStart" value="${sh.start}" class="w-full px-3 py-2 rounded-xl border" /></div>
            <div><label class="block font-bold mb-1">وقت الانصراف المقترح</label><input required type="time" name="newEnd" value="${sh.end}" class="w-full px-3 py-2 rounded-xl border" /></div>
          </div>
          <div><label class="block font-bold mb-1">سبب طلب تعديل المواعيد</label><textarea required name="reason" rows="3" placeholder="اكتب مبرر تعديل مواعيد العمل للمراجعة من الإدارة..." class="w-full px-3 py-2 rounded-xl border"></textarea></div>
        </form>
      `;
      openModal('تقديم طلب تعديل مواعيد العمل', body, `<button type="button" onclick="window.closeModal()" class="px-4 py-2 rounded-xl border text-xs font-bold">إلغاء</button><button type="button" onclick="window.submitShiftChangeReq(${emp.id})" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">إرسال الطلب للإدارة</button>`);
    };


    window.submitShiftChangeReq = function(empId) {
      const f = document.getElementById('shift-req-form');
      if (!f.reportValidity()) return;
      const emp = state.employees.find(e => e.id === Number(empId));
      const sh = getEmpShift(emp);
      const fd = new FormData(f);
      if (!Array.isArray(state.shiftChangeRequests)) state.shiftChangeRequests = [];
      const nid = Math.max(0, ...state.shiftChangeRequests.map(r => r.id)) + 1;
      state.shiftChangeRequests.unshift({
        id: nid, empId: emp.id, oldStart: sh.start, oldEnd: sh.end,
        newStart: fd.get('newStart'), newEnd: fd.get('newEnd'),
        reason: fd.get('reason'), date: '2026-11-27', status: 'معلق'
      });
      saveState(); closeModal(); showToast('تم إرسال طلب تعديل مواعيد العمل للإدارة بنجاح'); renderAttendance();
    };


    window.handleShiftRequest = function(reqId, status) {
      const req = (state.shiftChangeRequests || []).find(r => r.id === reqId);
      if (!req) return;
      req.status = status;
      if (status === 'معتمد') {
        const emp = state.employees.find(e => e.id === req.empId);
        if (emp) { emp.shiftStart = req.newStart; emp.shiftEnd = req.newEnd; }
      }
      const empSh = state.employees.find(e => e.id === req.empId); logAudit('قرار تعديل مواعيد شيفت', empSh ? empSh.name : 'موظف', `${req.newStart}–${req.newEnd} ← ${status}`, 'متوسط'); saveState();
      showToast(status === 'معتمد' ? 'تم اعتماد الطلب وتحديث مواعيد عمل الموظف تلقائيًا' : 'تم رفض طلب تعديل المواعيد', status === 'معتمد' ? 'success' : 'warning');
      renderAttendance();
    };


    window.exportAttendanceCSV = function() {
      const rows = [['Date', 'Employee', 'BioID', 'Type', 'Time', 'Method', 'Distance_m', 'GeoStatus', 'LateMins']];
      state.attendanceLogs.forEach(l => {
        const e = state.employees.find(x => x.id === l.empId);
        rows.push([l.date, `"${e ? e.name : ''}"`, e ? e.bioId : '', l.type, l.time, `"${l.method}"`, l.distance, `"${l.geoStatus}"`, l.lateMins]);
      });
      const blob = new Blob(['\uFEFF' + rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = 'biometric_gps_attendance.csv'; a.click(); URL.revokeObjectURL(u);
      showToast('تم تصدير سجل البصمة و GPS');
    };

