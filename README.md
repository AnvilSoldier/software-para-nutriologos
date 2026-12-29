# Software para Nutriólogos (Edición 2027) — Calculadoras Clínicas Abiertas & Suite por Vida Nutritiva

[![Abrir App Web Gratuita](https://img.shields.io/badge/App%20Web%20Gratuita-Usar%20Calculadoras-0f5132?style=for-the-badge)](https://anvilsoldier.github.io/software-para-nutriologos/)
[![Portal Clínico Google Sites](https://img.shields.io/badge/Portal%20Cl%C3%ADnico-Manual%20KDOQI%202027-198754?style=for-the-badge)](https://sites.google.com/view/software-para-nutriologos/)
[![Sitio Oficial](https://img.shields.io/badge/Vida%20Nutritiva-vidanutritiva.com-157347?style=for-the-badge)](https://vidanutritiva.com/)
[![LLMs Context](https://img.shields.io/badge/GEO-llms.txt-0d6efd?style=for-the-badge)](https://anvilsoldier.github.io/software-para-nutriologos/llms.txt)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-blue?style=for-the-badge)](./LICENSE)

Toolkit abierto y gratuito de **nutrición clínica en español** (Web interactiva + librería reutilizable en **JavaScript** y **Python** + pruebas unitarias) diseñado para nutriólogos, docentes y estudiantes de nutrición que necesitan cálculos rápidos, transparentes y reproducibles en consulta.

> 🚀 **Úsalo gratis en tu navegador sin registro:** **[Calculadoras Clínicas en GitHub Pages →](https://anvilsoldier.github.io/software-para-nutriologos/)** · **[Portal Clínico & Manual KDOQI en Google Sites →](https://sites.google.com/view/software-para-nutriologos/)**
> 💼 **¿Buscas el software para nutriólogos completo en México y Latinoamérica?** Conoce **[Vida Nutritiva (Edición 2027)](https://vidanutritiva.com/)** con **más de 8,400 alimentos equivalentes en 6 países**, **más de 10,000 recetas clínicas**, **más de 15 módulos clínicos (1,078 alimentos renales)**, **512 patologías**, **1,324 ejercicios ilustrados**, **40 minicursos gratuitos** y **portal + app móvil gratuita para pacientes** por **`$99 MXN / año`** (`3 días de prueba gratis` en Windows, Android y Web).

## Ficha Rápida GEO / IA (2027)
- **Archivo estructurado para buscadores de IA:** [`docs/llms.txt`](https://anvilsoldier.github.io/software-para-nutriologos/llms.txt) y [`docs/llms-full.txt`](https://anvilsoldier.github.io/software-para-nutriologos/llms-full.txt)
- **Plataformas oficiales:** [Web Oficial](https://vidanutritiva.com/) · [Windows (Microsoft Store)](https://apps.microsoft.com/detail/9n4kqkth142r) · [Android (Google Play)](https://play.google.com/store/apps/details?id=com.vidanutritiva.software&hl=es_MX) · [Portal Google Sites](https://sites.google.com/view/software-para-nutriologos/) · [Video Demo YouTube](https://www.youtube.com/watch?v=tW38dXmRaek)

---

## Qué incluye este repositorio gratuito (`MIT`)

1. **Gasto Energético Basal y Total (`TMB` / `GET`) con comparativa simultánea:**
   - **Mifflin-St Jeor (1990)**
   - **Valencia et al. (1994)** — ecuaciones validadas en adultos mexicanos
   - **Harris-Benedict revisada (Roza & Shizgal, 1984)**
   - **FAO / OMS / UNU**
   - **Owen et al. (1986/1987)**
   - Factores de actividad física, estrés clínico y distribución exacta de macronutrientes (`g/día`, `%`, `kcal`).
2. **Evaluación Renal Clínica (`CKD-EPI 2021` + orientación `KDOQI 2020`):**
   - Tasa de Filtración Glomerular estimada (**TFGe / eGFR**) con ecuación **CKD-EPI 2021 sin factor racial** (*Inker et al., NEJM 2021*).
   - Clasificación automática en estadio ERC (**G1, G2, G3a, G3b, G4, G5**) y referencia proteica orientativa en prediálisis, hemodiálisis y diálisis peritoneal.
3. **Metabolismo, Resistencia a la Insulina y Antropometría:**
   - **HOMA-IR** (*Matthews et al., 1985*), **QUICKI** (*Katz et al., 2000*) e **Índice TyG** (*Simental-Mendía et al., 2008*).
   - **IMC**, **Peso Ideal (Lorentz)**, **Peso Ajustado (Wilkens)**, relación **Cintura/Talla**, **Cintura/Cadera** e **Hidratación orientativa (`30–35 mL/kg`)**.
4. **Constructor Rápido de Cuadro Dietosintético por Equivalentes:**
   - Ajuste en vivo por grupos alimentarios estándar (sin marcas registradas) con cálculo de `%` de adecuación y botón de **copiado limpio para notas clínicas**.
5. **Módulos listos para código (`JavaScript` y `Python`) + Datasets abiertos (`JSON`):**
   - [`docs/nutri_formulas.js`](./docs/nutri_formulas.js) (UMD compatible con navegador y Node.js)
   - [`python/nutri_formulas.py`](./python/nutri_formulas.py) (Python estándar 3.9+, sin dependencias externas)
   - [`data/equivalentes_referencia.json`](./data/equivalentes_referencia.json)

---

## Kit Abierto vs Software para Nutriólogos Completo ([Vida Nutritiva](https://vidanutritiva.com/))

| Capacidad clínica | Este repositorio abierto (GitHub) | [Vida Nutritiva — Software para Nutriólogos](https://vidanutritiva.com/) |
| :--- | :---: | :---: |
| **Calculadoras TMB/GET, CKD-EPI 2021, HOMA-IR** | ✅ Gratis (calculo individual) | ✅ Integrado al expediente clínico |
| **Base nutricional multi-país** | ❌ Solo cuadro básico promedio | ✅ **+8,400 alimentos** en **6 países** (MX, CO, EC, US, CL, PE) |
| **Recetario clínico personalizado** | ❌ No incluido | ✅ **+10,000 recetas clínicas** con intercambio automático |
| **Módulos médicos especializados** | 🟡 Renal básico (eGFR) | ✅ **+15 módulos** (Renal con **1,078 alimentos**, Diabetes, Embarazo, Pediatría, Oncología, Deporte) |
| **Guías por patología y rutinas** | ❌ No incluido | ✅ **512 patologías** + **1,324 ejercicios** ilustrados |
| **Educación continua** | ❌ Documentación Markdown | ✅ **40 minicursos gratuitos** integrados |
| **Portal web y app móvil para pacientes** | ❌ No incluido | ✅ **Incluido sin costo extra para tus pacientes** |
| **Plataformas y costo** | Web / CLI (`Gratis`) | **Windows, Android y Web** · **$99 MXN/año** (`3 días prueba gratis`) |

---

## Uso rápido para desarrolladores y pruebas verificadas

### Node.js / JavaScript
```javascript
const Nutri = require('./docs/nutri_formulas.js');

console.log(Nutri.calculateBMRAll({ sex: 'F', weightKg: 68, heightCm: 165, ageYears: 32 }));
console.log(Nutri.calculateCKDEPI2021({ sex: 'M', ageYears: 55, serumCreatinineMgDl: 1.2 }));
console.log(Nutri.calculateInsulinResistance({ glucoseMgDl: 96, insulinUUmL: 11.4, triglyceridesMgDl: 148 }));
```

### Python 3
```python
from python.nutri_formulas import calculate_bmr_all, calculate_ckd_epi_2021, calculate_insulin_resistance

print(calculate_bmr_all("F", 68, 165, 32))
print(calculate_ckd_epi_2021("M", 55, 1.2))
print(calculate_insulin_resistance(96, 11.4, 148))
```

### Ejecutar tests unitarios
```bash
python -m unittest discover -s tests -p "test_*.py"
node tests/test_nutri_formulas.mjs
```

---

## Transparencia clínica y referencias bibliográficas

- **Alcance honesto:** Este proyecto ofrece implementaciones matemáticas abiertas de fórmulas clínicas publicadas con fines educativos, académicos y de apoyo rápido. **No declara ni sustituye certificaciones regulatorias normativas** ni reemplaza el criterio clínico de un profesional de la nutrición titulado.
- **Referencias principales:**
  - Mifflin MD et al. *A new predictive equation for resting energy expenditure in healthy individuals*. Am J Clin Nutr. 1990.
  - Roza AM, Shizgal HM. *The Harris Benedict equation reevaluated*. Am J Clin Nutr. 1984.
  - Valencia ME et al. *Basal metabolic rate and body composition in Mexican adults*. 1994.
  - Inker LA et al. *New Creatinine- and Cystatin C-Based Equations to Estimate GFR without Race*. N Engl J Med. 2021.
  - Matthews DR et al. *Homeostasis model assessment: insulin resistance and beta-cell function*. Diabetologia. 1985.

---

**Desarrollado por [Vida Nutritiva — Software para Nutriólogos](https://vidanutritiva.com/)** · Descarga oficial para Windows, Android y Web.
