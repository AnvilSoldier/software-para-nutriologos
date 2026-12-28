import assert from 'node:assert';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const Nutri = require('../docs/nutri_formulas.js');

// 1. BMR equations match clinical expected values
const f = Nutri.calculateBMRAll({ sex: 'F', weightKg: 68, heightCm: 165, ageYears: 32 });
assert.strictEqual(f.mifflin, 1390);
assert.strictEqual(f.valencia, 1420);
assert.strictEqual(f.owen, 1283);

// 2. GET & Macro distribution
const get = Nutri.calculateGET(f.mifflin, 1.375, 1.0);
assert.strictEqual(get, 1911);
const macros = Nutri.distributeMacros(2000, 20, 50, 30);
assert.strictEqual(macros.proteinG, 100);
assert.strictEqual(macros.carbsG, 250);
assert.strictEqual(macros.fatG, 66.7);

// 3. CKD-EPI 2021
const renal = Nutri.calculateCKDEPI2021({ sex: 'M', ageYears: 55, serumCreatinineMgDl: 1.2 });
assert.strictEqual(renal.stage, 'G2');
assert.ok(Math.abs(renal.egfr - 71.4) <= 0.1);
const renalF = Nutri.calculateCKDEPI2021({ sex: 'F', ageYears: 60, serumCreatinineMgDl: 2.5 });
assert.strictEqual(renalF.stage, 'G4');
assert.strictEqual(renalF.egfr, 21.5);

// 4. HOMA-IR / QUICKI / TyG
const ir = Nutri.calculateInsulinResistance({ glucoseMgDl: 96, insulinUUmL: 11.4, triglyceridesMgDl: 148 });
assert.strictEqual(ir.homaIr, 2.7);
assert.ok(Math.abs(ir.quicki - 0.329) < 0.002);
assert.ok(Math.abs(ir.tyg - 8.87) < 0.05);

// 5. Anthropometry
const ant = Nutri.calculateAnthropometry({ sex: 'F', weightKg: 68, heightCm: 165, waistCm: 84, hipCm: 101 });
assert.strictEqual(ant.bmi, 25.0);
assert.strictEqual(ant.idealLorentz, 59.0);
assert.strictEqual(ant.waistToHeight, 0.51);

// 6. Negative checks
assert.throws(() => Nutri.calculateBMRAll({ sex: 'F', weightKg: -5, heightCm: 165, ageYears: 32 }));
assert.throws(() => Nutri.distributeMacros(2000, 30, 50, 50));

console.log('ALL JS NUTRI TESTS PASSED');
