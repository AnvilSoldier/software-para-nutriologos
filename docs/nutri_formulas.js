/**
 * Calculadoras Clínicas de Nutrición — Módulo Abierto (MIT)
 * Proyecto comunitario de apoyo para Software para Nutriólogos (Edición 2027).
 * Portal clínico completo: https://vidanutritiva.com/
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NutriFormulas = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function round(val, decimals = 1) {
    const f = Math.pow(10, decimals);
    return Math.round((val + Number.EPSILON) * f) / f;
  }

  function validatePositive(value, label) {
    const num = Number(value);
    if (!Number.isFinite(num) || num <= 0) {
      throw new Error(`El campo "${label}" debe ser un número positivo.`);
    }
    return num;
  }

  /**
   * Calcula las 5 principales ecuaciones de Tasa Metabólica Basal (kcal/día).
   * @param {Object} params { sex: 'M'|'F', weightKg, heightCm, ageYears }
   */
  function calculateBMRAll({ sex, weightKg, heightCm, ageYears }) {
    const s = String(sex).toUpperCase();
    if (s !== 'M' && s !== 'F') throw new Error('sex debe ser "M" o "F"');
    const w = validatePositive(weightKg, 'peso (kg)');
    const h = validatePositive(heightCm, 'estatura (cm)');
    const a = validatePositive(ageYears, 'edad (años)');

    const mifflin = s === 'M'
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;

    // Harris-Benedict revisada (Roza & Shizgal, 1984)
    const harris = s === 'M'
      ? 88.362 + 13.397 * w + 4.799 * h - 5.677 * a
      : 447.593 + 9.247 * w + 3.098 * h - 4.330 * a;

    // Valencia et al. (población adulta mexicana, 1994)
    let valencia;
    if (s === 'M') {
      if (a < 30) valencia = 13.37 * w + 747;
      else if (a < 60) valencia = 13.08 * w + 693;
      else valencia = 14.21 * w + 429;
    } else {
      if (a < 30) valencia = 11.02 * w + 679;
      else if (a < 60) valencia = 10.92 * w + 677;
      else valencia = 10.98 * w + 520;
    }

    // FAO/OMS/UNU (ecuaciones por peso para adultos)
    let fao;
    if (s === 'M') {
      if (a < 30) fao = 15.3 * w + 679;
      else if (a < 60) fao = 11.6 * w + 879;
      else fao = 13.5 * w + 487;
    } else {
      if (a < 30) fao = 14.7 * w + 496;
      else if (a < 60) fao = 8.7 * w + 829;
      else fao = 10.5 * w + 596;
    }

    // Owen et al. (1986/1987)
    const owen = s === 'M' ? 879 + 10.2 * w : 795 + 7.18 * w;

    return {
      mifflin: Math.round(mifflin),
      harris: Math.round(harris),
      valencia: Math.round(valencia),
      fao: Math.round(fao),
      owen: Math.round(owen),
    };
  }

  function calculateGET(bmr, activityFactor = 1.375, stressFactor = 1.0) {
    const base = validatePositive(bmr, 'TMB');
    const act = validatePositive(activityFactor, 'factor de actividad');
    const str = validatePositive(stressFactor, 'factor de estrés');
    return Math.round(base * act * str);
  }

  function distributeMacros(totalKcal, proteinPct = 20, carbsPct = 50, fatPct = 30) {
    const kcal = validatePositive(totalKcal, 'kcal totales');
    const sum = Number(proteinPct) + Number(carbsPct) + Number(fatPct);
    if (Math.abs(sum - 100) > 0.5) {
      throw new Error('La suma de porcentajes de macronutrientes debe ser 100%.');
    }
    const pKcal = (kcal * proteinPct) / 100;
    const cKcal = (kcal * carbsPct) / 100;
    const fKcal = (kcal * fatPct) / 100;
    return {
      totalKcal: Math.round(kcal),
      proteinG: round(pKcal / 4, 1),
      proteinKcal: Math.round(pKcal),
      carbsG: round(cKcal / 4, 1),
      carbsKcal: Math.round(cKcal),
      fatG: round(fKcal / 9, 1),
      fatKcal: Math.round(fKcal),
    };
  }

  /**
   * Filtrado Glomerular Estimado CKD-EPI 2021 (Inker et al., NEJM 2021 — sin factor racial).
   */
  function calculateCKDEPI2021({ sex, ageYears, serumCreatinineMgDl }) {
    const s = String(sex).toUpperCase();
    if (s !== 'M' && s !== 'F') throw new Error('sex debe ser "M" o "F"');
    const age = validatePositive(ageYears, 'edad (años)');
    const scr = validatePositive(serumCreatinineMgDl, 'creatinina sérica (mg/dL)');

    const isFemale = s === 'F';
    const kappa = isFemale ? 0.7 : 0.9;
    const alpha = isFemale ? -0.241 : -0.302;
    const mult = isFemale ? 1.012 : 1.0;

    const ratio = scr / kappa;
    const minPart = Math.pow(Math.min(ratio, 1), alpha);
    const maxPart = Math.pow(Math.max(ratio, 1), -1.2);
    const egfr = 142 * minPart * maxPart * Math.pow(0.9938, age) * mult;
    const value = round(egfr, 1);

    let stage = 'G1';
    let label = 'Normal o alta (>=90 mL/min/1.73m2)';
    if (value < 15) {
      stage = 'G5';
      label = 'Falla renal (<15 mL/min/1.73m2)';
    } else if (value < 30) {
      stage = 'G4';
      label = 'Descenso grave (15-29 mL/min/1.73m2)';
    } else if (value < 45) {
      stage = 'G3b';
      label = 'Descenso moderado a grave (30-44 mL/min/1.73m2)';
    } else if (value < 60) {
      stage = 'G3a';
      label = 'Descenso leve a moderado (45-59 mL/min/1.73m2)';
    } else if (value < 90) {
      stage = 'G2';
      label = 'Ligeramente disminuida (60-89 mL/min/1.73m2)';
    }

    return { egfr: value, stage, label };
  }

  /**
   * Indicadores de resistencia a la insulina: HOMA-IR, QUICKI y TyG.
   */
  function calculateInsulinResistance({ glucoseMgDl, insulinUUmL, triglyceridesMgDl }) {
    const glu = validatePositive(glucoseMgDl, 'glucosa en ayuno (mg/dL)');
    const ins = validatePositive(insulinUUmL, 'insulina basal (uU/mL)');
    const homaIr = round((glu * ins) / 405, 2);
    const quicki = round(1 / (Math.log10(ins) + Math.log10(glu)), 3);

    let tyg = null;
    if (triglyceridesMgDl !== undefined && triglyceridesMgDl !== null && Number(triglyceridesMgDl) > 0) {
      const tg = Number(triglyceridesMgDl);
      tyg = round(Math.log((tg * glu) / 2), 2);
    }

    let homaStatus = 'Sensibilidad normal orientativa (<2.0)';
    if (homaIr >= 2.9) homaStatus = 'Resistencia a la insulina significativa orientativa (>=2.9)';
    else if (homaIr >= 2.0) homaStatus = 'Sospecha o resistencia temprana orientativa (2.0-2.89)';

    return { homaIr, quicki, tyg, homaStatus };
  }

  /**
   * Antropometría e índices básicos: IMC, Lorentz ideal, peso ajustado, cintura/talla, hidratación.
   */
  function calculateAnthropometry({ sex, weightKg, heightCm, waistCm, hipCm }) {
    const s = String(sex).toUpperCase();
    const w = validatePositive(weightKg, 'peso (kg)');
    const hCm = validatePositive(heightCm, 'estatura (cm)');
    const hM = hCm / 100;

    const bmi = round(w / (hM * hM), 1);
    let bmiCategory = 'Normopeso (18.5-24.9)';
    if (bmi < 18.5) bmiCategory = 'Bajo peso (<18.5)';
    else if (bmi >= 40) bmiCategory = 'Obesidad grado III (>=40)';
    else if (bmi >= 35) bmiCategory = 'Obesidad grado II (35.0-39.9)';
    else if (bmi >= 30) bmiCategory = 'Obesidad grado I (30.0-34.9)';
    else if (bmi >= 25) bmiCategory = 'Sobrepeso (25.0-29.9)';

    const idealLorentz = round(hCm - 100 - (hCm - 150) / (s === 'M' ? 4 : 2.5), 1);
    const adjustedWeight = w > idealLorentz ? round(idealLorentz + 0.25 * (w - idealLorentz), 1) : w;
    const waterMinMl = Math.round(w * 30);
    const waterMaxMl = Math.round(w * 35);

    let waistToHeight = null;
    if (waistCm && Number(waistCm) > 0) waistToHeight = round(Number(waistCm) / hCm, 2);

    let waistToHip = null;
    if (waistCm && hipCm && Number(waistCm) > 0 && Number(hipCm) > 0) {
      waistToHip = round(Number(waistCm) / Number(hipCm), 2);
    }

    return {
      bmi,
      bmiCategory,
      idealLorentz,
      adjustedWeight,
      waterRangeMl: `${waterMinMl} - ${waterMaxMl} mL/día`,
      waistToHeight,
      waistToHip,
    };
  }

  return {
    calculateBMRAll,
    calculateGET,
    distributeMacros,
    calculateCKDEPI2021,
    calculateInsulinResistance,
    calculateAnthropometry,
    round,
  };
});
