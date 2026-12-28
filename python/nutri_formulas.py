"""
Calculadoras Clínicas de Nutrición — Módulo Abierto en Python (MIT)
Software para Nutriólogos (Edición 2027) · https://vidanutritiva.com/
Uso educativo y de apoyo clínico. No sustituye el criterio del profesional.
"""
from __future__ import annotations
import math
from typing import Dict, Optional


def _pos(value: float, label: str) -> float:
    val = float(value)
    if not math.isfinite(val) or val <= 0:
        raise ValueError(f'El parámetro "{label}" debe ser mayor a 0.')
    return val


def calculate_bmr_all(sex: str, weight_kg: float, height_cm: float, age_years: float) -> Dict[str, int]:
    """Calcula 5 ecuaciones clínicas de Tasa Metabólica Basal (kcal/día)."""
    s = sex.strip().upper()
    if s not in ("M", "F"):
        raise ValueError('sex debe ser "M" o "F"')
    w = _pos(weight_kg, "weight_kg")
    h = _pos(height_cm, "height_cm")
    a = _pos(age_years, "age_years")

    mifflin = (10 * w + 6.25 * h - 5 * a + 5) if s == "M" else (10 * w + 6.25 * h - 5 * a - 161)
    harris = (
        88.362 + 13.397 * w + 4.799 * h - 5.677 * a
        if s == "M"
        else 447.593 + 9.247 * w + 3.098 * h - 4.330 * a
    )

    if s == "M":
        valencia = 13.37 * w + 747 if a < 30 else (13.08 * w + 693 if a < 60 else 14.21 * w + 429)
        fao = 15.3 * w + 679 if a < 30 else (11.6 * w + 879 if a < 60 else 13.5 * w + 487)
    else:
        valencia = 11.02 * w + 679 if a < 30 else (10.92 * w + 677 if a < 60 else 10.98 * w + 520)
        fao = 14.7 * w + 496 if a < 30 else (8.7 * w + 829 if a < 60 else 10.5 * w + 596)

    owen = (879 + 10.2 * w) if s == "M" else (795 + 7.18 * w)

    return {
        "mifflin": round(mifflin),
        "harris": round(harris),
        "valencia": round(valencia),
        "fao": round(fao),
        "owen": round(owen),
    }


def calculate_ckd_epi_2021(sex: str, age_years: float, serum_creatinine_mg_dl: float) -> Dict[str, object]:
    """eGFR CKD-EPI 2021 (Inker et al., NEJM 2021, sin factor racial)."""
    s = sex.strip().upper()
    if s not in ("M", "F"):
        raise ValueError('sex debe ser "M" o "F"')
    age = _pos(age_years, "age_years")
    scr = _pos(serum_creatinine_mg_dl, "serum_creatinine_mg_dl")

    is_female = s == "F"
    kappa = 0.7 if is_female else 0.9
    alpha = -0.241 if is_female else -0.302
    mult = 1.012 if is_female else 1.0

    ratio = scr / kappa
    egfr = 142.0 * (min(ratio, 1.0) ** alpha) * (max(ratio, 1.0) ** -1.2) * (0.9938 ** age) * mult
    val = round(egfr, 1)

    if val < 15:
        stage = "G5"
    elif val < 30:
        stage = "G4"
    elif val < 45:
        stage = "G3b"
    elif val < 60:
        stage = "G3a"
    elif val < 90:
        stage = "G2"
    else:
        stage = "G1"

    return {"egfr": val, "stage": stage}


def calculate_insulin_resistance(
    glucose_mg_dl: float, insulin_uu_ml: float, triglycerides_mg_dl: Optional[float] = None
) -> Dict[str, Optional[float]]:
    """Calcula HOMA-IR, QUICKI y opcionalmente Índice TyG."""
    glu = _pos(glucose_mg_dl, "glucose_mg_dl")
    ins = _pos(insulin_uu_ml, "insulin_uu_ml")
    homa_ir = round((glu * ins) / 405.0, 2)
    quicki = round(1.0 / (math.log10(ins) + math.log10(glu)), 3)
    tyg = None
    if triglycerides_mg_dl is not None and triglycerides_mg_dl > 0:
        tyg = round(math.log((float(triglycerides_mg_dl) * glu) / 2.0), 2)
    return {"homa_ir": homa_ir, "quicki": quicki, "tyg": tyg}
