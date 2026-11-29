// Auto-migrated from the original monolithic index.html <script> block.
import { NAV_ITEMS, STORAGE_KEY, SYNC_URL_KEY } from './constants.js';


    // =========================================================================
    // 3. SEED STATE
    // =========================================================================
    export function getDefaultState() {
      return {
        isLoggedIn: false,
        lang: 'ar',
        darkMode: false,
        signatures: {},
        supabaseCfg: { url: '', anonKey: '', table: 'zagh_hr_state' },
        syncModalTab: 'gas',
        activeTab: 'dashboard',
        currentUserId: 1,
        empSearch: '',
        empDeptFilter: 'الكل',
        geofence: {
          hqName: 'المقر الرئيسي — الدقي، الجيزة',
          lat: 30.0385,
          lng: 31.2122,
          radiusMeters: 250,
          shiftStart: '09:00',
          graceMinutes: 15
        },
        punchDraft: {
          empId: 1,
          mode: 'inside', // inside | outside | remote | live
          liveLat: 30.0389,
          liveLng: 31.2125
        },
        remoteDraft: {
          empId: 2,
          useCustomTime: false,
          customTime: '17:05'
        },
        shiftChangeRequests: [
          { id: 1, empId: 2, oldStart: '17:00', oldEnd: '21:00', newStart: '18:00', newEnd: '22:00', reason: 'تعارض مع محاضرة دراسية مسائية', date: '2026-11-27', status: 'معلق' },
          { id: 2, empId: 5, oldStart: '17:00', oldEnd: '21:00', newStart: '16:00', newEnd: '20:00', reason: 'ظروف أسرية مؤقتة', date: '2026-11-26', status: 'معتمد' }
        ],
        simGross: 18500,
        simInsWage: 16700,
        selectedContractEmpId: 1,
        alertRules: [
          { id: 'r_contract', label: 'تنبيه تلقائي قبل انتهاء عقد الموظف بـ 45 يومًا', enabled: true, recipient: 'hr@company.com' },
          { id: 'r_s1', label: 'تنبيه فوري عند تأخر استمارة س1 أو نقص مسوغات التعيين', enabled: true, recipient: 'hr.ops@company.com' },
          { id: 'r_geo', label: 'إشعار بريد إلكتروني عند تسجيل بصمة خارج النطاق الجغرافي GPS', enabled: true, recipient: 'managers@company.com' },
          { id: 'r_leave', label: 'تنبيه لمدير القسم عند وجود طلبات إجازة معلقة', enabled: true, recipient: 'managers@company.com' }
        ],
        emailLog: [
          { id: 1, date: '2026-11-26 10:15', to: 'hr@company.com', subject: 'تنبيه: قرب انتهاء عقد مريم عادل فوزي (خلال 18 يومًا)', channel: 'بريد آلي (Apps Script)', status: 'تم الإرسال' },
          { id: 2, date: '2026-11-25 09:32', to: 'managers@company.com', subject: 'تنبيه بصمة GPS: تسجيل حضور خارج النطاق — عمر خالد الشناوي', channel: 'بريد آلي (Apps Script)', status: 'تم الإرسال' }
        ],
        employees: [
          {
            id: 1, code: 'EMP-101', bioId: 'BIO-101', name: 'سارة محمود عبد الرحمن', email: 'sara.m@company.com',
            title: 'مديرة قسم التسويق الرقمي', dept: 'التسويق', grade: 'G3',
            contractType: 'محدد المدة (سنوي)', workMode: 'حضوري', hireDate: '2024-03-01', contractEnd: '2027-02-28',
            grossSalary: 18500, insWage: 16700, bonus: 1500, deduction: 0,
            annualBalance: 21, usedAnnual: 6, perfScore: 92, status: 'نشط',
            docs: ['nid','birth','edu','crim','kaab','med111','s1','contract4']
          },
          {
            id: 2, code: 'EMP-102', bioId: 'BIO-102', name: 'كريم طارق حسن', email: 'karim.t@company.com',
            title: 'أخصائي شراء إعلانات (Media Buyer)', dept: 'التسويق', grade: 'G2',
            contractType: 'دوام جزئي', workMode: 'عن بُعد', hireDate: '2025-05-15', contractEnd: '2027-05-14',
            grossSalary: 11000, insWage: 11000, bonus: 500, deduction: 0,
            annualBalance: 21, usedAnnual: 4, perfScore: 86, status: 'نشط',
            docs: ['nid','birth','edu','mil','crim','kaab','med111','s1','contract4']
          },
          {
            id: 3, code: 'EMP-103', bioId: 'BIO-103', name: 'مريم عادل فوزي', email: 'mariam.a@company.com',
            title: 'أخصائية خدمة عملاء وتجربة عملاء', dept: 'خدمة العملاء', grade: 'G1',
            contractType: 'محدد المدة (فترة اختبار)', workMode: 'حضوري', hireDate: '2026-09-10', contractEnd: '2026-12-15',
            grossSalary: 8500, insWage: 8500, bonus: 0, deduction: 0,
            annualBalance: 15, usedAnnual: 1, perfScore: 81, status: 'فترة اختبار',
            docs: ['nid','birth','edu','crim','s1','contract4']
          },
          {
            id: 4, code: 'EMP-104', bioId: 'BIO-104', name: 'عمر خالد الشناوي', email: 'omar.k@company.com',
            title: 'مسؤول مبيعات B2B', dept: 'المبيعات', grade: 'G2',
            contractType: 'محدد المدة (سنوي)', workMode: 'هجين', hireDate: '2025-01-10', contractEnd: '2026-12-20',
            grossSalary: 14000, insWage: 14000, bonus: 2500, deduction: 0,
            annualBalance: 21, usedAnnual: 8, perfScore: 89, status: 'نشط',
            docs: ['nid','birth','edu','mil','crim','kaab','med111','s1','contract4']
          },
          {
            id: 5, code: 'EMP-105', bioId: 'BIO-105', name: 'نورهان ياسر إبراهيم', email: 'nourhan.y@company.com',
            title: 'مصممة جرافيك ومونتاج فيديو', dept: 'التسويق', grade: 'G2',
            contractType: 'دوام جزئي', workMode: 'عن بُعد', hireDate: '2026-11-15', contractEnd: '2027-02-15',
            grossSalary: 9500, insWage: 9500, bonus: 0, deduction: 0,
            annualBalance: 15, usedAnnual: 0, perfScore: 78, status: 'فترة اختبار',
            docs: ['nid','edu','contract4']
          },
          {
            id: 6, code: 'EMP-106', bioId: 'BIO-106', name: 'أحمد حسام الدين', email: 'ahmed.hossam@company.com',
            title: 'مدير الموارد البشرية والعمليات', dept: 'الموارد البشرية والعمليات', grade: 'G5',
            contractType: 'غير محدد المدة', workMode: 'هجين', hireDate: '2023-06-01', contractEnd: '2028-06-01',
            grossSalary: 36000, insWage: 16700, bonus: 0, deduction: 0,
            annualBalance: 21, usedAnnual: 5, perfScore: 95, status: 'نشط',
            docs: ['nid','birth','edu','mil','crim','kaab','med111','s1','contract4']
          }
        ],
        attendanceLogs: [
          { id: 1, empId: 1, date: '2026-11-27', type: 'حضور', time: '08:54', method: 'بصمة حيوية + GPS', distance: 42, geoStatus: 'داخل النطاق', lateMins: 0 },
          { id: 2, empId: 3, date: '2026-11-27', type: 'حضور', time: '09:24', method: 'بصمة حيوية + GPS', distance: 85, geoStatus: 'داخل النطاق', lateMins: 24 },
          { id: 3, empId: 4, date: '2026-11-27', type: 'حضور', time: '09:12', method: 'بصمة موبايل GPS', distance: 1420, geoStatus: 'خارج النطاق', lateMins: 12 },
          { id: 4, empId: 2, date: '2026-11-27', type: 'حضور', time: '08:58', method: 'بصمة سحابية (عن بُعد)', distance: 0, geoStatus: 'عمل عن بُعد', lateMins: 0 }
        ],
        candidates: [
          { id: 1, name: 'عبد العزيز محمود', role: 'مصمم جرافيك ومونتاج فيديو', stage: 'مقابلة فنية', score: 88, redFlag: false, source: 'LinkedIn', expectedSalary: 10000 },
          { id: 2, name: 'يوسف سامي', role: 'أخصائي مبيعات B2B', stage: 'عرض عمل', score: 91, redFlag: false, source: 'Wuzzuf', expectedSalary: 13500 },
          { id: 3, name: 'مصطفى علاء', role: 'أخصائي مبيعات B2B', stage: 'فرز مبدئي', score: 62, redFlag: true, source: 'Wuzzuf', expectedSalary: 15000 }
        ],
        leaveRequests: [
          { id: 1, empId: 1, type: 'إجازة سنوية', days: 3, from: '2026-12-06', to: '2026-12-08', reason: 'ظروف عائلية', status: 'معلق' },
          { id: 2, empId: 4, type: 'إجازة عارضة', days: 1, from: '2026-11-29', to: '2026-11-29', reason: 'موعد حكومي', status: 'معلق' }
        ],
        trainings: [
          { id: 1, title: 'ضريبة المرتبات (قانون 7/2024) والتأمينات 2026', dept: 'الموارد البشرية والعمليات', attendees: 2, cost: 4500, date: '2026-12-10', status: 'مجدول' },
          { id: 2, title: 'تحليلات الأداء الإعلاني المتقدمة', dept: 'التسويق', attendees: 3, cost: 6000, date: '2026-11-20', status: 'مكتمل' }
        ],
        users: [
          {
            id: 1, code: 'ADMIN-01', password: '123456', name: 'أحمد حسام الدين', email: 'ahmed.hossam@company.com', role: 'مدير النظام (Super Admin)', active: true,
            tabs: NAV_ITEMS.map(n => n.id),
            actions: { canAddEmp: true, canEditEmp: true, canDeleteEmp: true, canManageGeo: true, canViewPayroll: true, canSendEmails: true }
          },
          {
            id: 2, code: 'MGR-02', password: '123456', name: 'سارة محمود', email: 'sara.m@company.com', role: 'مدير قسم', active: true,
            tabs: ['dashboard','attendance','employees','recruitment','leaves_perf'],
            actions: { canAddEmp: false, canEditEmp: false, canDeleteEmp: false, canManageGeo: false, canViewPayroll: false, canSendEmails: false }
          },
          {
            id: 3, code: 'TAX-03', password: '123456', name: 'محمود عادل', email: 'mahmoud.tax@company.com', role: 'محاسب رواتب وضرائب', active: true,
            tabs: ['dashboard','payroll','contracts','alerts','loans_assets','eosb'],
            actions: { canAddEmp: false, canEditEmp: false, canDeleteEmp: false, canManageGeo: false, canViewPayroll: true, canSendEmails: true }
          },
          {
            id: 4, code: 'EMP-102', password: '123456', name: 'كريم طارق حسن', email: 'karim.t@company.com', role: 'موظف (ESS)', active: true, linkedEmpId: 2,
            tabs: ['ess'],
            actions: { canAddEmp: false, canEditEmp: false, canDeleteEmp: false, canManageGeo: false, canViewPayroll: false, canSendEmails: false }
          }
        ],
        loans: [
          { id: 1, empId: 4, amount: 6000, months: 6, monthlyInstallment: 1000, paidMonths: 2, startDate: '2026-09-01', reason: 'سلفة شخصية', status: 'نشط' },
          { id: 2, empId: 2, amount: 3000, months: 3, monthlyInstallment: 1000, paidMonths: 1, startDate: '2026-10-01', reason: 'سلفة طارئة', status: 'نشط' }
        ],
        assets: [
          { id: 1, empId: 1, name: 'لابتوب MacBook Air M2', serial: 'ZAGH-LT-01', category: 'أجهزة إلكترونية', assignedDate: '2024-03-05', status: 'مسلّمة للموظف' },
          { id: 2, empId: 2, name: 'حسابات إعلانية + بريد الشركة', serial: 'ZAGH-ACC-02', category: 'صلاحيات رقمية', assignedDate: '2025-05-15', status: 'مسلّمة للموظف' },
          { id: 3, empId: 4, name: 'خط هاتف عمل (Vodafone Business)', serial: 'SIM-0109-44', category: 'خطوط واتصالات', assignedDate: '2025-01-12', status: 'مسلّمة للموظف' }
        ],
        penalties: [
          { id: 1, empId: 3, date: '2026-11-22', violation: 'تأخير متكرر عن الموعد (+30 دقيقة)', daysDeducted: 0.5, amount: 141.67, status: 'مفعّل على الراتب' }
        ],
        eosbDraft: { empId: 4, endDate: '2026-12-31', reason: 'انتهاء عقد محدد المدة' },
        selfieRequired: true,
        stratSubTab: 'expenses',
        expenses: [
          { id: 1, empId: 4, title: 'انتقالات ومأمورية زيارة عميل (المعادي)', category: 'مأموريات وانتقالات', amount: 650, date: '2026-11-24', receiptImg: '', status: 'معتمد' },
          { id: 2, empId: 1, title: 'اشتراك أدوات تصميم ومونتاج شهري', category: 'أدوات وبرمجيات', amount: 1200, date: '2026-11-26', receiptImg: '', status: 'معلق' }
        ],
        egyptHolidays: [
          { date: '2027-01-07', name: 'عيد الميلاد المجيد' },
          { date: '2027-01-25', name: 'عيد الشرطة وثورة 25 يناير' },
          { date: '2027-03-09', name: 'عيد الفطر المبارك (تقديري)' },
          { date: '2027-04-25', name: 'عيد تحرير سيناء' },
          { date: '2027-05-01', name: 'عيد العمال' },
          { date: '2027-07-23', name: 'ثورة 23 يوليو' },
          { date: '2027-10-06', name: 'عيد القوات المسلحة (6 أكتوبر)' }
        ],
        roster: [
          { empId: 1, sun: 'صباحي', mon: 'صباحي', tue: 'صباحي', wed: 'صباحي', thu: 'صباحي', holidayDays: 0, nightShifts: 0 },
          { empId: 2, sun: 'مسائي', mon: 'مسائي', tue: 'مسائي', wed: 'مسائي', thu: 'مسائي', holidayDays: 1, nightShifts: 0 },
          { empId: 3, sun: 'صباحي', mon: 'صباحي', tue: 'ليلي', wed: 'ليلي', thu: 'صباحي', holidayDays: 0, nightShifts: 2 },
          { empId: 4, sun: 'صباحي', mon: 'مأمورية', tue: 'صباحي', wed: 'مأمورية', thu: 'صباحي', holidayDays: 0, nightShifts: 0 },
          { empId: 5, sun: 'مسائي', mon: 'مسائي', tue: 'مسائي', wed: 'مسائي', thu: 'مسائي', holidayDays: 0, nightShifts: 0 },
          { empId: 6, sun: 'صباحي', mon: 'صباحي', tue: 'صباحي', wed: 'صباحي', thu: 'صباحي', holidayDays: 0, nightShifts: 0 }
        ],
        eval360Draft: { empId: 5, managerScore: 64, peerScore: 68, selfScore: 72 },
        pips: [
          { id: 1, empId: 5, score: 66, startDate: '2026-11-28', goal30: 'تسليم التصاميم دون أخطاء مقاسات بنسبة 95%', goal60: 'تقليص زمن تنفيذ الفيديو الترويجي إلى 4 ساعات', goal90: 'اجتياز تقييم الأداء بنسبة 80% فأكثر', done30: true, done60: false, done90: false, status: 'قيد التنفيذ' }
        ],
        analyticsMeta: { avgTimeToHireDays: 18, costPerHireEGP: 3200, exitsLast12Months: 1 },
        entSubTab: 'branches',
        activeCompanyId: 1,
        companies: [
          { id: 1, name: 'ZAGH Digital — المقر الرئيسي (الدقي)', hqLat: 30.0385, hqLng: 31.2122, taxId: '542-819-301', status: 'نشط' },
          { id: 2, name: 'ZAGH فرع المعادي — مبيعات B2B', hqLat: 29.9602, hqLng: 31.2569, taxId: '542-819-302', status: 'نشط' },
          { id: 3, name: 'شركة عميل خارجي (إدارة HR / BPO)', hqLat: 30.0444, hqLng: 31.2357, taxId: '710-445-900', status: 'نشط' }
        ],
        qrEmpId: 1,
        tickets: [
          { id: 1, empId: 1, type: 'خطاب مفردات مرتب للبنك', priority: 'عاجل', sla: '24 ساعة', date: '2026-11-27', status: 'جديد' },
          { id: 2, empId: 4, type: 'خطاب HR للسفارة (تأشيرة سفر)', priority: 'عادي', sla: '48 ساعة', date: '2026-11-26', status: 'قيد التنفيذ' },
          { id: 3, empId: 2, type: 'استفسار عن شريحة التأمينات 2026', priority: 'عادي', sla: '24 ساعة', date: '2026-11-25', status: 'مغلق' }
        ],
        enpsScores: [9, 10, 8, 9, 7, 10],
        approvals: [
          { id: 1, title: 'زيادة راتب استثنائية — عمر خالد الشناوي (+2,000 ج.م)', requester: 'سارة محمود', amount: 2000, stage: 1, status: 'قيد الاعتماد' },
          { id: 2, title: 'سلفة طويلة الأجل — مريم عادل فوزي (8,000 ج.م)', requester: 'مريم عادل فوزي', amount: 8000, stage: 2, status: 'قيد الاعتماد' },
          { id: 3, title: 'شراء تراخيص برامج تصميم سنوية (12,000 ج.م)', requester: 'سارة محمود', amount: 12000, stage: 3, status: 'معتمد نهائيًا' }
        ],
        budgetDraft: { annualRaisePct: 7, newHires: 4, avgNewHireGross: 13500 },
        settingsSubTab: 'whitelabel',
        brandConfig: {
          brandName: 'ZAGH HR',
          customLogo: '',
          taxRegNo: '542-819-301',
          insRegNo: '2026-99412',
          insMin: 2700,
          insMax: 16700,
          empInsPct: 11,
          coInsPct: 18.75,
          personalExemption: 20000
        },
        medicalPolicy: {
          provider: 'AXA Egypt / بوبا للتأمين الطبي',
          policyNo: 'MED-ZAGH-2026-88',
          renewalDate: '2027-01-15'
        },
        medicalMembers: [
          { id: 1, empId: 1, tier: 'Class A (VIP)', dependents: 2, annualCost: 14500, cardNo: 'AXA-9901', status: 'ساري' },
          { id: 2, empId: 4, tier: 'Class B (Standard)', dependents: 1, annualCost: 9200, cardNo: 'AXA-9904', status: 'ساري' },
          { id: 3, empId: 6, tier: 'Class A (VIP)', dependents: 0, annualCost: 11000, cardNo: 'AXA-9906', status: 'ساري' }
        ],
        auditFilter: 'الكل',
        auditLog: [
          { id: 1, timestamp: '2026-11-27 10:05', actor: 'أحمد حسام الدين', role: 'مدير النظام', action: 'تعديل راتب', target: 'سارة محمود عبد الرحمن', details: 'تحديث الحافز الشهري إلى 1,500 ج.م وإعادة حساب الضريبة', severity: 'عالي' },
          { id: 2, timestamp: '2026-11-27 09:40', actor: 'أحمد حسام الدين', role: 'مدير النظام', action: 'تسجيل جزاء', target: 'مريم عادل فوزي', details: 'خصم نصف يوم (141.67 ج.م) بسبب التأخير المتكرر', severity: 'متوسط' },
          { id: 3, timestamp: '2026-11-26 16:12', actor: 'أحمد حسام الدين', role: 'مدير النظام', action: 'اعتماد مواعيد شيفت', target: 'نورهان ياسر إبراهيم', details: 'تعديل مواعيد العمل عن بُعد إلى 16:00 – 20:00', severity: 'عادي' }
        ],
        scorecardDraft: { tech: 34, problem: 18, comm: 13, culture: 13, commit: 9, redFlag: false },
        appraisalDraft: { empId: 3, kpis: 82, comp: 85, disc: 90 }
      };
    }


    export function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return getDefaultState();
        return { ...getDefaultState(), ...JSON.parse(raw) };
      } catch (e) {
        return getDefaultState();
      }
    }


    export let state = loadState();

    // ES module bindings can't be reassigned from importing files, so any code
    // that used to do a full `state = ...` replacement (restoring a backup,
    // resetting demo data) now goes through this instead.
    export function setState(newState) {
      state = newState;
    }

    export let syncTimer = null;


    export function getSyncUrl() {
      try {
        const params = new URLSearchParams(window.location.search);
        const fromParam = params.get('api');
        if (fromParam && fromParam.startsWith('https://')) {
          localStorage.setItem(SYNC_URL_KEY, fromParam);
          return fromParam;
        }
        return localStorage.getItem(SYNC_URL_KEY) || '';
      } catch (e) {
        return '';
      }
    }


    export function updateSyncDot(status) {
      const dot = document.getElementById('sync-dot');
      if (!dot) return;
      const url = getSyncUrl();
      if (status === 'syncing') dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-pulse';
      else if (status === 'error') dot.className = 'w-2 h-2 rounded-full bg-rose-500';
      else if (url) dot.className = 'w-2 h-2 rounded-full bg-emerald-500';
      else dot.className = 'w-2 h-2 rounded-full bg-slate-400';
    }


    export async function pushToCloud() {
      const url = getSyncUrl();
      if (!url || !url.startsWith('https://')) return;
      updateSyncDot('syncing');
      try {
        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'save', payload: state, updatedAt: new Date().toISOString() })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        updateSyncDot('ok');
      } catch (e) {
        updateSyncDot('error');
      }
    }


    export function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      if (getSyncUrl()) {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(pushToCloud, 600);
      }
    }

