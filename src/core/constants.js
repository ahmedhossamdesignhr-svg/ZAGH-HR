// Auto-migrated from the original monolithic index.html <script> block.

    // =========================================================================
    // 1. STATUTORY CONSTANTS (EGYPT 2026: TAX LAW 7/2024 + INS LAW 148/2019)
    // =========================================================================
    export const STORAGE_KEY = 'hr_enterprise_os_v1';

    export const SYNC_URL_KEY = 'hr_enterprise_sync_url_v1';


    export const INS_MIN_2026 = 2700;

    export const INS_MAX_2026 = 16700;

    export const INS_EMP_RATE = 0.11;

    export const INS_CO_RATE  = 0.1875;

    export const PERSONAL_EXEMPTION_ANNUAL = 20000; // القانون 7 لسنة 2024


    export const DOC_ITEMS = [
      { id: 'nid', label: 'بطاقة الرقم القومي سارية' },
      { id: 'birth', label: 'شهادة الميلاد المميكنة' },
      { id: 'edu', label: 'أصل المؤهل الدراسي' },
      { id: 'mil', label: 'الموقف من التجنيد' },
      { id: 'crim', label: 'صحيفة الحالة الجنائية (فيش)' },
      { id: 'kaab', label: 'كعب العمل (مكتب العمل)' },
      { id: 'med111', label: 'نموذج 111 كشف طبي' },
      { id: 's1', label: 'استمارة س1 تأمينات (خلال 14 يومًا)' },
      { id: 'contract4', label: 'عقد عمل عربي (4 نسخ موقعة)' }
    ];


    export const SALARY_GRADES = [
      { grade: 'G1', title: 'مبتدئ (Junior)', min: 6500, mid: 8000, max: 9500, exp: '0 – 2 سنة' },
      { grade: 'G2', title: 'متوسط (Mid-Level)', min: 9500, mid: 12000, max: 14500, exp: '2 – 4 سنوات' },
      { grade: 'G3', title: 'أول (Senior)', min: 14500, mid: 18000, max: 22000, exp: '4 – 7 سنوات' },
      { grade: 'G4', title: 'قائد فريق (Team Lead)', min: 22000, mid: 27000, max: 33000, exp: '6 – 9 سنوات' },
      { grade: 'G5', title: 'مدير إدارة (Manager)', min: 33000, mid: 42000, max: 55000, exp: '8 – 12 سنة' },
      { grade: 'G6', title: 'مدير تنفيذي (Director/VP)', min: 55000, mid: 75000, max: 110000, exp: '12+ سنة' }
    ];


    export const NAV_ITEMS = [
      { id: 'dashboard', label: 'لوحة القيادة التنفيذية', icon: 'layout-dashboard', subtitle: 'مؤشرات القوى العاملة، البصمة الحية، العقود، والالتزام الضريبي' },
      { id: 'attendance', label: 'حضور البصمة و GPS', icon: 'fingerprint', subtitle: 'محطة البصمة الحيوية، النطاق الجغرافي (Geofencing)، وسجل التأخير' },
      { id: 'contracts', label: 'إدارة العقود والمستندات', icon: 'file-signature', subtitle: 'تتبع انتهاء العقود والتجديد، خزنة المسوغات، ومولد العقود' },
      { id: 'payroll', label: 'سلم الرواتب والضرائب', icon: 'calculator', subtitle: 'ضريبة كسب العمل (قانون 7/2024)، تأمينات 2026، وسلم الدرجات' },
      { id: 'alerts', label: 'مركز التنبيهات البريدية', icon: 'mail-warning', subtitle: 'الأتمتة البريدية للعقود والغياب والمسوغات وسجل الإرسال' },
      { id: 'employees', label: 'دليل الموظفين (HRIS)', icon: 'users', subtitle: 'إضافة وتعديل وحذف الموظفين والهيكل التنظيمي' },
      { id: 'recruitment', label: 'التوظيف (ATS & Veto)', icon: 'briefcase', subtitle: 'مسار المرشحين وبطاقة التقييم من 100 نقطة مع قاعدة الفيتو' },
      { id: 'leaves_perf', label: 'الإجازات والأداء والتدريب', icon: 'award', subtitle: 'اعتماد الإجازات، التقييم الموزون (60/25/15)، وخطة التدريب' },
      { id: 'loans_assets', label: 'السلف والعُهد والجزاءات', icon: 'briefcase-business', subtitle: 'إدارة السلف والخصم التلقائي، سجل العُهد، وربط الجزاءات بالراتب' },
      { id: 'eosb', label: 'التسوية النهائية واستمارة س6', icon: 'file-check-2', subtitle: 'حاسبة مكافأة نهاية الخدمة، مقابل الإجازات، وفحص العُهد واستمارة س6' },
      { id: 'ess', label: 'بوابة الموظف الذاتية (ESS)', icon: 'user-round-check', subtitle: 'دخول خاص للموظف: قسيمة الراتب، البصمة عن بُعد، وطلبات الإجازة والشيفت' },
      { id: 'org_analytics', label: 'الهيكل التنظيمي وتحليلات HR', icon: 'network', subtitle: 'الهيكل الشجري التفاعلي، معدل الدوران، زمن التوظيف، ومؤشر Compa-Ratio' },
      { id: 'expenses_roster', label: 'المأموريات والورديات و 360°', icon: 'layers', subtitle: 'مصروفات العمل والفواتير، جدول الورديات والعطلات الرسمية، والتقييم 360° و PIP' },
      { id: 'enterprise_hub', label: 'الفروع • QR • التذاكر • الميزانية', icon: 'building-2', subtitle: 'تعدد الشركات، كارنيه QR، مكتب المساعدة و eNPS، الاعتمادات المتعددة، وميزانية 2027' },
      { id: 'audit', label: 'سجل التدقيق والرقابة', icon: 'shield-alert', subtitle: 'توثيق غير قابل للتعديل لكل عملية حساسة لحماية النظام من التلاعب' },
      { id: 'settings_medical', label: 'التأمين الطبي و White-Label', icon: 'sliders-horizontal', subtitle: 'إعدادات الهوية القابلة للتخصيص، التأمين الطبي الخاص، والنسخ الاحتياطي الكامل' },
      { id: 'permissions', label: 'مركز الصلاحيات (RBAC)', icon: 'shield-check', subtitle: 'إدارة المستخدمين وتحديد الصلاحيات لكل شاشة وإجراء' }
    ];


    export const ACTION_PERMS = [
      { key: 'canAddEmp', label: 'إضافة موظف' },
      { key: 'canEditEmp', label: 'تعديل موظف/عقد' },
      { key: 'canDeleteEmp', label: 'حذف موظف' },
      { key: 'canManageGeo', label: 'تعديل نطاق GPS' },
      { key: 'canViewPayroll', label: 'سلم الرواتب والضرائب' },
      { key: 'canSendEmails', label: 'إرسال تنبيهات بريدية' }
    ];


    // =========================================================================
    // 7. MAIN RENDER LOOP
    // =========================================================================
    export const EN_NAV = {
      dashboard: { label: 'Executive Dashboard', subtitle: 'Workforce KPIs, Live GPS Attendance, Contracts & Tax Compliance' },
      attendance: { label: 'Biometric & GPS Attendance', subtitle: 'Fingerprint, GPS Geofencing, Selfie Check-in & Remote Shift Portal' },
      contracts: { label: 'Contracts & Docs Vault', subtitle: 'Contract Renewals, 9 Statutory Docs & E-Signed Arabic Contracts' },
      payroll: { label: 'Taxable Payroll & Scale', subtitle: 'Egypt Income Tax (Law 7/2024), Social Insurance 2026 & Grades G1–G6' },
      alerts: { label: 'Email Alerts Center', subtitle: 'Automated MailApp Alerts for Contracts, GPS & Compliance' },
      employees: { label: 'Employees (HRIS)', subtitle: 'Add, Edit, Delete Staff & Live Tax Preview' },
      recruitment: { label: 'Recruitment (ATS)', subtitle: 'Candidate Pipeline & 100-Point Scorecard with Red Flag Veto' },
      leaves_perf: { label: 'Leaves, Perf & L&D', subtitle: 'Leave Approvals, Weighted Appraisal & Training' },
      loans_assets: { label: 'Loans, Assets & Penalties', subtitle: 'Auto-Deducted Loans & Penalties + Custody Register' },
      eosb: { label: 'End of Service & Form S6', subtitle: 'Gratuity, Leave Encashment, Asset Clearance & E-Signed S6' },
      ess: { label: 'Employee Self-Service (ESS)', subtitle: 'Personal Payslip, Remote Punch, Leave & Shift Requests' },
      org_analytics: { label: 'Org Chart & Analytics', subtitle: 'Interactive Org Tree, Turnover, Time-to-Hire & Compa-Ratio' },
      expenses_roster: { label: 'Expenses, Roster & 360°', subtitle: 'Expense Claims, Shift Roster/Holidays & 360° Auto-PIP' },
      enterprise_hub: { label: 'Enterprise Hub (Branches, QR & Budget)', subtitle: 'Multi-Company, Digital QR ID, Helpdesk/eNPS, Approvals & 2027 Budget' },
      audit: { label: 'Audit Trail', subtitle: 'Immutable Security Log of Every Sensitive HR Action' },
      settings_medical: { label: 'Medical Insurance & White-Label', subtitle: 'Custom Branding, Statutory Config, Private Medical Policy & Full Backup' },
      permissions: { label: 'Permissions (RBAC)', subtitle: 'User Accounts, Roles & Granular Access Control' }
    };

