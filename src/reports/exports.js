// Auto-migrated from the original monolithic index.html <script> block.
import { PERSONAL_EXEMPTION_ANNUAL } from '../core/constants.js';
import { getEmpPayroll } from '../core/payrollEngine.js';
import { showToast } from '../core/helpers.js';
import { state } from '../core/state.js';


    // Statutory Official Exports (Bank Sheet, Annual Tax Form 6, Social Ins Form S2)
    export function downloadCSVHelper(filename, rows) {
      const blob = new Blob([String.fromCharCode(0xFEFF) + rows.map(r => r.join(',')).join(String.fromCharCode(10))], { type: 'text/csv;charset=utf-8;' });
      const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = filename; a.click(); URL.revokeObjectURL(u);
    }

    window.exportBankTransferCSV = function() {
      const rows = [['EmpCode', 'BeneficiaryName', 'BankRef_IBAN', 'NetSalary_EGP', 'Currency', 'Narrative']];
      state.employees.forEach(e => {
        const p = getEmpPayroll(e);
        rows.push([e.code, `"${e.name}"`, `EG-BANK-${e.code}`, p.net.toFixed(2), 'EGP', '"ZAGH HR Salary Nov 2026"']);
      });
      downloadCSVHelper('ZAGH_HR_Bank_Transfer_Nov2026.csv', rows);
      showToast('تم استخراج شيت تحويل الرواتب البنكي');
    };

    window.exportTaxAnnualCSV = function() {
      const rows = [['EmpCode', 'Name', 'AnnualGross', 'AnnualEmpIns_11%', 'PersonalExemption', 'AnnualTaxable', 'TaxColumn', 'AnnualTax', 'MonthlyTax']];
      state.employees.forEach(e => {
        const p = getEmpPayroll(e);
        rows.push([e.code, `"${e.name}"`, (p.totalGross * 12).toFixed(2), (p.empIns * 12).toFixed(2), PERSONAL_EXEMPTION_ANNUAL, p.taxInfo.taxableAnnual || 0, `"${p.taxInfo.columnLabel}"`, p.taxInfo.annualTax.toFixed(2), p.monthlyTax.toFixed(2)]);
      });
      downloadCSVHelper('ZAGH_HR_Annual_Tax_Form6_2026.csv', rows);
      showToast('تم استخراج كشف التسوية الضريبية السنوية (نموذج 6)');
    };

    window.exportFormS2CSV = function() {
      const rows = [['EmpCode', 'Name', 'HireDate', 'GrossSalary', 'InsWage_2026', 'EmpShare_11%', 'EmployerShare_18.75%', 'TotalIns_29.75%']];
      state.employees.forEach(e => {
        const p = getEmpPayroll(e);
        rows.push([e.code, `"${e.name}"`, e.hireDate, p.gross.toFixed(2), p.insWage.toFixed(2), p.empIns.toFixed(2), p.coIns.toFixed(2), (p.empIns + p.coIns).toFixed(2)]);
      });
      downloadCSVHelper('ZAGH_HR_Social_Insurance_FormS2_2026.csv', rows);
      showToast('تم استخراج استمارة تعديل الأجور التأمينية (س2)');
    };

