(function () {
  'use strict';
  const F = window.NutriFormulas;

  const EQUIV_GROUPS = [
    { id: 'verduras', name: 'Verduras', kcal: 25, p: 2, f: 0, c: 4, def: 4 },
    { id: 'frutas', name: 'Frutas', kcal: 60, p: 0, f: 0, c: 15, def: 3 },
    { id: 'cereales_sg', name: 'Cereales sin grasa', kcal: 70, p: 2, f: 0, c: 15, def: 6 },
    { id: 'cereales_cg', name: 'Cereales con grasa', kcal: 115, p: 2, f: 5, c: 15, def: 0 },
    { id: 'leguminosas', name: 'Leguminosas', kcal: 120, p: 8, f: 1, c: 20, def: 1 },
    { id: 'aoa_mb', name: 'Proteína animal muy baja en grasa', kcal: 40, p: 7, f: 1, c: 0, def: 3 },
    { id: 'aoa_b', name: 'Proteína animal baja en grasa', kcal: 55, p: 7, f: 3, c: 0, def: 3 },
    { id: 'aoa_m', name: 'Proteína animal moderada en grasa', kcal: 75, p: 7, f: 5, c: 0, def: 1 },
    { id: 'leche_d', name: 'Lácteos descremados', kcal: 95, p: 9, f: 2, c: 12, def: 1 },
    { id: 'grasas_sp', name: 'Aceites y grasas sin proteína', kcal: 45, p: 0, f: 5, c: 0, def: 4 },
    { id: 'grasas_cp', name: 'Grasas con proteína (oleaginosas)', kcal: 70, p: 3, f: 5, c: 3, def: 2 },
  ];

  let lastSummary = {};

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => { el.style.display = 'none'; }, 2400);
  }

  function updateEnergy() {
    try {
      const sex = document.getElementById('en-sex').value;
      const weightKg = Number(document.getElementById('en-weight').value);
      const heightCm = Number(document.getElementById('en-height').value);
      const ageYears = Number(document.getElementById('en-age').value);
      const activity = Number(document.getElementById('en-activity').value);
      const stress = Number(document.getElementById('en-stress').value);
      const eq = document.getElementById('en-eq').value;
      const pPct = Number(document.getElementById('en-ppct').value);
      const cPct = Number(document.getElementById('en-cpct').value);
      const fPct = Number(document.getElementById('en-fpct').value);

      const bmrs = F.calculateBMRAll({ sex, weightKg, heightCm, ageYears });
      const selectedBmr = bmrs[eq];
      const getKcal = F.calculateGET(selectedBmr, activity, stress);
      const macros = F.distributeMacros(getKcal, pPct, cPct, fPct);

      document.getElementById('res-bmr').textContent = `${selectedBmr} kcal/día`;
      document.getElementById('res-get').textContent = `${getKcal} kcal/día`;
      document.getElementById('res-macros').innerHTML =
        `Proteína: <strong>${macros.proteinG} g</strong> (${pPct}%) · Carbohidratos: <strong>${macros.carbsG} g</strong> (${cPct}%) · Lípidos: <strong>${macros.fatG} g</strong> (${fPct}%)`;

      const tbody = document.getElementById('bmr-table-body');
      tbody.innerHTML = [
        ['Mifflin-St Jeor (1990)', bmrs.mifflin],
        ['Valencia (Adultos México, 1994)', bmrs.valencia],
        ['Harris-Benedict Revisada (1984)', bmrs.harris],
        ['FAO / OMS / UNU', bmrs.fao],
        ['Owen (1986/87)', bmrs.owen],
      ].map(([name, val]) => `<tr><td>${name}</td><td><strong>${val} kcal</strong></td><td>${F.calculateGET(val, activity, stress)} kcal</td></tr>`).join('');

      document.getElementById('en-error').textContent = '';
      lastSummary.energy = { eq, bmr: selectedBmr, getKcal, macros, weightKg, heightCm, ageYears, sex };
      updateDietGrid();
    } catch (err) {
      document.getElementById('en-error').textContent = err.message;
    }
  }

  function updateRenal() {
    try {
      const sex = document.getElementById('ren-sex').value;
      const ageYears = Number(document.getElementById('ren-age').value);
      const scr = Number(document.getElementById('ren-scr').value);
      const modality = document.getElementById('ren-mod').value;
      const weightKg = Number(document.getElementById('en-weight').value) || 70;

      const res = F.calculateCKDEPI2021({ sex, ageYears, serumCreatinineMgDl: scr });
      document.getElementById('res-egfr').textContent = `${res.egfr} mL/min/1.73 m²`;
      document.getElementById('res-ckd-stage').textContent = `Estadio ${res.stage} — ${res.label}`;

      let proteinNote = '0.8 g/kg/día (referencia general adulto)';
      if (modality === 'hd') proteinNote = `1.0 - 1.2 g/kg/día (${Math.round(weightKg * 1.0)}-${Math.round(weightKg * 1.2)} g/día orientativos en hemodiálisis KDOQI 2020)`;
      else if (modality === 'dp') proteinNote = `1.0 - 1.2 g/kg/día (${Math.round(weightKg * 1.0)}-${Math.round(weightKg * 1.2)} g/día orientativos en diálisis peritoneal)`;
      else if (['G3a', 'G3b', 'G4', 'G5'].includes(res.stage)) {
        proteinNote = `0.55 - 0.60 g/kg/día sin diabetes (${Math.round(weightKg * 0.55)}-${Math.round(weightKg * 0.60)} g/día orientativos en prediálisis KDOQI 2020)`;
      }
      document.getElementById('res-kdoqi-note').textContent = proteinNote;
      document.getElementById('ren-error').textContent = '';
      lastSummary.renal = { ...res, scr, proteinNote };
    } catch (err) {
      document.getElementById('ren-error').textContent = err.message;
    }
  }

  function updateMetabolic() {
    try {
      const glu = Number(document.getElementById('met-glu').value);
      const ins = Number(document.getElementById('met-ins').value);
      const tg = Number(document.getElementById('met-tg').value);
      const sex = document.getElementById('en-sex').value;
      const weightKg = Number(document.getElementById('en-weight').value);
      const heightCm = Number(document.getElementById('en-height').value);
      const waistCm = Number(document.getElementById('met-waist').value);
      const hipCm = Number(document.getElementById('met-hip').value);

      const ir = F.calculateInsulinResistance({ glucoseMgDl: glu, insulinUUmL: ins, triglyceridesMgDl: tg });
      const ant = F.calculateAnthropometry({ sex, weightKg, heightCm, waistCm, hipCm });

      document.getElementById('res-homa').textContent = `${ir.homaIr}`;
      document.getElementById('res-homa-desc').textContent = `${ir.homaStatus} · QUICKI: ${ir.quicki}${ir.tyg !== null ? ` · TyG: ${ir.tyg}` : ''}`;
      document.getElementById('res-bmi').textContent = `${ant.bmi} kg/m² (${ant.bmiCategory})`;
      document.getElementById('res-ant-extra').textContent =
        `Peso ideal Lorentz: ${ant.idealLorentz} kg · Peso ajustado: ${ant.adjustedWeight} kg · Hidratación orientativa: ${ant.waterRangeMl}` +
        (ant.waistToHeight ? ` · Cintura/Talla: ${ant.waistToHeight}` : '') +
        (ant.waistToHip ? ` · Cintura/Cadera: ${ant.waistToHip}` : '');
      document.getElementById('met-error').textContent = '';
      lastSummary.metabolic = { ir, ant };
    } catch (err) {
      document.getElementById('met-error').textContent = err.message;
    }
  }

  function renderDietTable() {
    const tbody = document.getElementById('diet-tbody');
    tbody.innerHTML = EQUIV_GROUPS.map(g => `
      <tr>
        <td>${g.name}</td>
        <td><input class="eq-input" type="number" min="0" max="30" step="0.5" data-gid="${g.id}" value="${g.def}"></td>
        <td id="dk-${g.id}">0</td>
        <td id="dp-${g.id}">0</td>
        <td id="df-${g.id}">0</td>
        <td id="dc-${g.id}">0</td>
      </tr>
    `).join('');
    tbody.querySelectorAll('.eq-input').forEach(inp => inp.addEventListener('input', updateDietGrid));
  }

  function updateDietGrid() {
    let tk = 0, tp = 0, tf = 0, tc = 0;
    EQUIV_GROUPS.forEach(g => {
      const inp = document.querySelector(`.eq-input[data-gid="${g.id}"]`);
      const qty = Math.max(0, Number(inp ? inp.value : 0) || 0);
      const k = qty * g.kcal;
      const p = qty * g.p;
      const f = qty * g.f;
      const c = qty * g.c;
      tk += k; tp += p; tf += f; tc += c;
      document.getElementById(`dk-${g.id}`).textContent = Math.round(k);
      document.getElementById(`dp-${g.id}`).textContent = p.toFixed(1);
      document.getElementById(`df-${g.id}`).textContent = f.toFixed(1);
      document.getElementById(`dc-${g.id}`).textContent = c.toFixed(1);
    });
    const target = lastSummary.energy ? lastSummary.energy.getKcal : 1800;
    const adeq = Math.round((tk / target) * 100);
    document.getElementById('diet-totals').innerHTML =
      `Total cuadro: <strong>${Math.round(tk)} kcal</strong> (${adeq}% de meta ${target} kcal) · Prot: <strong>${tp.toFixed(1)} g</strong> · Líp: <strong>${tf.toFixed(1)} g</strong> · HC: <strong>${tc.toFixed(1)} g</strong>`;
    lastSummary.diet = { tk: Math.round(tk), adeq, tp: tp.toFixed(1), tf: tf.toFixed(1), tc: tc.toFixed(1) };
  }

  function copySummary() {
    const e = lastSummary.energy || {};
    const r = lastSummary.renal || {};
    const m = lastSummary.metabolic || {};
    const d = lastSummary.diet || {};
    const txt = [
      '=== RESUMEN CLÍNICO ORIENTATIVO ===',
      e.getKcal ? `Energía (${e.eq}): TMB ${e.bmr} kcal | GET ${e.getKcal} kcal | Prot ${e.macros.proteinG}g / HC ${e.macros.carbsG}g / Líp ${e.macros.fatG}g` : '',
      m.ant ? `Antropometría: IMC ${m.ant.bmi} (${m.ant.bmiCategory}) | Ideal ${m.ant.idealLorentz} kg | Agua ${m.ant.waterRangeMl}` : '',
      m.ir ? `Resistencia a la Insulina: HOMA-IR ${m.ir.homaIr} | QUICKI ${m.ir.quicki}${m.ir.tyg !== null ? ` | TyG ${m.ir.tyg}` : ''}` : '',
      r.egfr ? `Renal CKD-EPI 2021: TFGe ${r.egfr} mL/min/1.73m2 (Estadio ${r.stage}) | ${r.proteinNote}` : '',
      d.tk ? `Cuadro Dietosintético: ${d.tk} kcal (${d.adeq}% adecuación) | P:${d.tp}g L:${d.tf}g HC:${d.tc}g` : '',
      'Generado con la suite abierta Software para Nutriólogos · https://vidanutritiva.com/',
    ].filter(Boolean).join('\n');
    navigator.clipboard.writeText(txt).then(() => showToast('Resumen clínico copiado al portapapeles'));
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
      });
    });

    ['en-sex', 'en-weight', 'en-height', 'en-age', 'en-activity', 'en-stress', 'en-eq', 'en-ppct', 'en-cpct', 'en-fpct'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        updateEnergy();
        updateRenal();
        updateMetabolic();
      });
    });
    ['ren-sex', 'ren-age', 'ren-scr', 'ren-mod'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateRenal);
    });
    ['met-glu', 'met-ins', 'met-tg', 'met-waist', 'met-hip'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateMetabolic);
    });

    document.getElementById('btn-copy-summary').addEventListener('click', copySummary);

    renderDietTable();
    updateEnergy();
    updateRenal();
    updateMetabolic();
  });
})();
