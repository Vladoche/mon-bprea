import { describe, expect, it } from 'vitest';
import { accountingStatements, balanceFromAnnexes, financialStructure, indicators, incomeStatement, nextOpening } from '../../assets/accounting-synthesis.js';

const row = (account, net) => ({ account, debitBalance: Math.max(0, net * 100), creditBalance: Math.max(0, -net * 100) });
const rows = Object.entries({ 512: 7310, 31111: 300, 215: 3000, 2815: -1000, 44567: 690,
  60111: 1000, 6031: 200, 68112: 1000, 701: -2000, 101: -10500 }).map(([code, value]) => row(code, value));

describe('synthèse dérivée des soldes', () => {
  it('retrouve la fixture UC4-B indépendante', () => {
    const { income, balance, sig, finance } = accountingStatements({ rows });
    expect(income).toMatchObject({ charges: 220_000, products: 200_000, result: -20_000 });
    expect(balance).toMatchObject({ gross: 300_000, depreciation: 100_000, fixed: 200_000, active: 1_030_000,
      passive: 1_030_000, equity: 1_030_000, result: -20_000, difference: 0 });
    expect(sig).toMatchObject({ production: 200_000, external: 120_000, valueAdded: 80_000, ebe: 80_000,
      operating: -20_000, net: -20_000, caf: 80_000 });
    expect(finance).toMatchObject({ workingCapital: 830_000, operatingNeed: 99_000, need: 99_000,
      cash: 731_000, stableResources: 1_130_000 });
  });

  it('présente les variations signées sur une balance limitée aux comptes de gestion', () => {
    const income = incomeStatement([row('60111', 400), row('6031', -100), row('701', -900), row('71355', 160), row('7587', -50)]);
    expect(income.groups.A).toMatchObject({ main: 40_000, variation: -10_000, total: 30_000 });
    expect(income.groups.J).toMatchObject({ main: 90_000, variation: -16_000, total: 74_000 });
    expect(income.result).toBe(49_000);
  });

  it('reconstitue le capital quand toutes les annexes sont fournies, même avec la seule valeur nette', () => {
    const partial = rows.filter(line => !['101', '215', '2815', '512', '31111', '44567'].includes(line.account));
    const annex = balanceFromAnnexes(partial.concat(row('108', 100)), { rows: [row('512', 7310), row('31111', 300), row('44567', 690)],
      netFixed: [{ account: '215', label: 'Matériel', net: 200_000 }], missingCapital: true });
    expect(annex.balance).toMatchObject({ gross: null, depreciation: null, fixed: 200_000, capital: 1_060_000,
      owner: -10_000, equity: 1_030_000, difference: 0 });
    expect(annex.finance).toBeNull();
    expect(nextOpening(annex.balance).capital).toBe(1_030_000);
  });

  it('isole une anomalie d’équilibre et refuse les comptes non classés et le double résultat', () => {
    const { balance, finance } = accountingStatements({ rows: rows.concat(row('108', 100)) });
    expect(balance.difference).toBe(10_000);
    expect(finance).toBeNull();
    expect(() => accountingStatements({ rows: rows.concat(row('120', -200)) })).toThrow(/résultat/);
    expect(() => accountingStatements({ rows: rows.concat(row('888', 1)) })).toThrow(/888/);
  });

  it('distingue dette, découvert, subventions, cession et ratios non calculables', () => {
    const source = [row('215', 18000), row('2815', -4000), row('31111', 2000), row('411', 1500), row('512', -2700),
      row('164', -11300), row('401', -4000), row('131', -2000), row('139', 300), row('101', 5000),
      row('701', -8000), row('741', -1400), row('747', -300), row('757', -400), row('657', 350),
      row('60111', 3000), row('68112', 2800), row('6611', 1150)];
    const { balance, income, sig } = accountingStatements({ rows: source });
    expect(income.result).toBe(280_000);
    expect(sig).toMatchObject({ ebe: 640_000, caf: 525_000 });
    expect(balance.difference).toBe(0);
    const finance = financialStructure(balance);
    expect(finance).toMatchObject({ cash: -270_000, need: -50_000, workingCapital: -320_000 });
    const results = indicators({ ...balance, equity: -1 }, finance, sig, { nearPrincipal: 110_000, annualPayment: 150_000 });
    expect(results).toMatchObject({ shortDebt: 780_000, longDebt: 1_020_000, equityReturn: null });
  });
});
