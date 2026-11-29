// Auto-migrated from the original monolithic index.html <script> block.
import { INS_MAX_2026, INS_MIN_2026, PERSONAL_EXEMPTION_ANNUAL } from './constants.js';
import { state } from './state.js';


    // =========================================================================
    // 2. EGYPTIAN TAX & PAYROLL ENGINE (LAW 7/2024 6-COLUMN BRACKET DROP RULE)
    // =========================================================================
    export function calcEgyptianIncomeTax(annualTaxableRaw) {
      // Round down to nearest 10 EGP per Article 8
      const taxable = Math.max(0, Math.floor((Number(annualTaxableRaw) || 0) / 10) * 10);
      if (taxable <= 0) return { annualTax: 0, monthlyTax: 0, columnLabel: 'معفى', breakdown: [] };

      let slices = [];
      let columnLabel = '';
      if (taxable <= 600000) {
        columnLabel = 'العمود 1 (حتى 600 ألف)';
        slices = [
          { from: 0, to: 40000, rate: 0 },
          { from: 40000, to: 55000, rate: 0.10 },
          { from: 55000, to: 70000, rate: 0.15 },
          { from: 70000, to: 200000, rate: 0.20 },
          { from: 200000, to: 400000, rate: 0.225 },
          { from: 400000, to: 600000, rate: 0.25 }
        ];
      } else if (taxable <= 700000) {
        columnLabel = 'العمود 2 (600–700 ألف • سقوط 0%)';
        slices = [
          { from: 0, to: 55000, rate: 0.10 },
          { from: 55000, to: 70000, rate: 0.15 },
          { from: 70000, to: 200000, rate: 0.20 },
          { from: 200000, to: 400000, rate: 0.225 },
          { from: 400000, to: 700000, rate: 0.25 }
        ];
      } else if (taxable <= 800000) {
        columnLabel = 'العمود 3 (700–800 ألف • سقوط 0% و10%)';
        slices = [
          { from: 0, to: 70000, rate: 0.15 },
          { from: 70000, to: 200000, rate: 0.20 },
          { from: 200000, to: 400000, rate: 0.225 },
          { from: 400000, to: 800000, rate: 0.25 }
        ];
      } else if (taxable <= 900000) {
        columnLabel = 'العمود 4 (800–900 ألف • سقوط حتى 15%)';
        slices = [
          { from: 0, to: 200000, rate: 0.20 },
          { from: 200000, to: 400000, rate: 0.225 },
          { from: 400000, to: 900000, rate: 0.25 }
        ];
      } else if (taxable <= 1200000) {
        columnLabel = 'العمود 5 (900 ألف–1.2 مليون • سقوط حتى 20%)';
        slices = [
          { from: 0, to: 400000, rate: 0.225 },
          { from: 400000, to: 1200000, rate: 0.25 }
        ];
      } else {
        columnLabel = 'العمود 6 (أكثر من 1.2 مليون • سقوط حتى 22.5%)';
        slices = [
          { from: 0, to: 1200000, rate: 0.25 },
          { from: 1200000, to: Infinity, rate: 0.275 }
        ];
      }

      let annualTax = 0;
      const breakdown = [];
      for (const s of slices) {
        if (taxable > s.from) {
          const amount = Math.min(taxable, s.to) - s.from;
          const tax = amount * s.rate;
          annualTax += tax;
          breakdown.push({
            label: s.to === Infinity ? `أكثر من ${s.from.toLocaleString('en-US')}` : `${s.from.toLocaleString('en-US')} – ${s.to.toLocaleString('en-US')}`,
            rate: (s.rate * 100) + '%',
            amount,
            tax
          });
        }
      }
      return {
        taxableAnnual: taxable,
        annualTax: Math.round(annualTax * 100) / 100,
        monthlyTax: Math.round((annualTax / 12) * 100) / 100,
        columnLabel,
        breakdown
      };
    }


    export function calcFullPayroll(gross, customInsWage, bonus = 0, deduction = 0, isInsured = true, isTaxable = true) {
      const g = Math.max(0, Number(gross) || 0);
      const b = Math.max(0, Number(bonus) || 0);
      const d = Math.max(0, Number(deduction) || 0);
      const totalGross = g + b;
      const rawIns = customInsWage !== undefined && customInsWage !== null ? Number(customInsWage) : g;
      const cfg = (typeof state !== 'undefined' && state && state.brandConfig) ? state.brandConfig : {};
      const insMin = Number(cfg.insMin) || INS_MIN_2026;
      const insMax = Number(cfg.insMax) || INS_MAX_2026;
      const empRate = (Number(cfg.empInsPct) || 11) / 100;
      const coRate = (Number(cfg.coInsPct) || 18.75) / 100;
      const persEx = Number(cfg.personalExemption) || PERSONAL_EXEMPTION_ANNUAL;

      const insWage = isInsured ? Math.min(insMax, Math.max(insMin, rawIns)) : 0;
      const empIns = isInsured ? Math.round(insWage * empRate * 100) / 100 : 0;
      const coIns = isInsured ? Math.round(insWage * coRate * 100) / 100 : 0;

      const annualTaxable = isTaxable ? Math.max(0, ((totalGross - empIns) * 12) - persEx) : 0;
      const taxInfo = isTaxable ? calcEgyptianIncomeTax(annualTaxable) : { taxableAnnual: 0, annualTax: 0, monthlyTax: 0, columnLabel: 'غير خاضع للضريبة', breakdown: [] };
      const net = Math.max(0, Math.round((totalGross - empIns - taxInfo.monthlyTax - d) * 100) / 100);
      const ctc = Math.round((totalGross + coIns) * 100) / 100;
      const effectiveTaxRate = totalGross > 0 ? Math.round((taxInfo.monthlyTax / totalGross) * 1000) / 10 : 0;

      return { gross: g, bonus: b, deduction: d, totalGross, insWage, empIns, coIns, taxInfo, monthlyTax: taxInfo.monthlyTax, net, ctc, effectiveTaxRate, isInsured, isTaxable };
    }


    // Haversine Distance in Meters for GPS Geofencing
    export function haversineMeters(lat1, lon1, lat2, lon2) {
      const R = 6371000;
      const toRad = x => (x * Math.PI) / 180;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
      return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
    }


    export function daysUntil(dateStr) {
      const target = new Date(dateStr + 'T00:00:00');
      const now = new Date('2026-11-27T00:00:00');
      return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    }


    export function getEmpAutoDeductions(empId) {
      const loanDed = (state.loans || []).filter(l => l.empId === empId && l.status === 'نشط').reduce((sum, l) => sum + (Number(l.monthlyInstallment) || 0), 0);
      const penDed = (state.penalties || []).filter(p => p.empId === empId && p.status === 'مفعّل على الراتب').reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
      return { loanDed: Math.round(loanDed * 100) / 100, penDed: Math.round(penDed * 100) / 100, totalAuto: Math.round((loanDed + penDed) * 100) / 100 };
    }


    export function getEmpAutoAdditions(empId, grossSalary) {
      const expAdd = (state.expenses || []).filter(x => x.empId === empId && x.status === 'معتمد').reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
      const ros = (state.roster || []).find(r => r.empId === empId);
      const daily = (Number(grossSalary) || 0) / 30;
      const holidayAdd = ros ? Math.round((ros.holidayDays || 0) * daily * 2 * 100) / 100 : 0;
      const nightAdd = ros ? Math.round((ros.nightShifts || 0) * (daily * 0.35) * 100) / 100 : 0;
      return { expAdd, holidayAdd, nightAdd, totalAdd: Math.round((expAdd + holidayAdd + nightAdd) * 100) / 100 };
    }


    export function getEmpPayroll(e) {
      const auto = getEmpAutoDeductions(e.id);
      const add = getEmpAutoAdditions(e.id, e.grossSalary);
      const totalBonus = (Number(e.bonus) || 0) + add.totalAdd;
      const totalDed = (Number(e.deduction) || 0) + auto.totalAuto;
      return { ...calcFullPayroll(e.grossSalary, e.insWage, totalBonus, totalDed, e.isInsured !== false, e.isTaxable !== false), auto, add };
    }


    export function getEmpShift(emp) {
      if (!emp) return { start: '09:00', end: '17:00' };
      if (emp.shiftStart && emp.shiftEnd) return { start: emp.shiftStart, end: emp.shiftEnd };
      if (emp.contractType && emp.contractType.includes('جزئي')) return { start: '17:00', end: '21:00' };
      return { start: '09:00', end: '17:00' };
    }


    export function timeToMins(tStr) {
      const [h, m] = String(tStr || '09:00').split(':').map(Number);
      return (h || 0) * 60 + (m || 0);
    }

