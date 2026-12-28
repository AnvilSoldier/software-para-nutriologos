import os, sys, unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from python.nutri_formulas import (
    calculate_bmr_all,
    calculate_ckd_epi_2021,
    calculate_insulin_resistance,
)


class TestNutriFormulas(unittest.TestCase):
    def test_bmr_equations_female_and_male(self):
        f_res = calculate_bmr_all('F', 68, 165, 32)
        self.assertEqual(f_res['mifflin'], 1390)
        self.assertEqual(f_res['valencia'], 1420)
        self.assertEqual(f_res['owen'], 1283)

        m_res = calculate_bmr_all('M', 75, 175, 30)
        self.assertEqual(m_res['mifflin'], 1699)
        self.assertEqual(m_res['valencia'], 1674)

    def test_ckd_epi_2021_race_free(self):
        # Male age 55, Scr 1.2 -> exact CKD-EPI 2021 eGFR = 71.4 (G2)
        res_m = calculate_ckd_epi_2021('M', 55, 1.2)
        self.assertEqual(res_m['stage'], 'G2')
        self.assertAlmostEqual(res_m['egfr'], 71.4, delta=0.1)

        # Female age 60, Scr 2.5 -> exact CKD-EPI 2021 eGFR = 21.5 (G4)
        res_f = calculate_ckd_epi_2021('F', 60, 2.5)
        self.assertEqual(res_f['stage'], 'G4')
        self.assertEqual(res_f['egfr'], 21.5)

    def test_insulin_resistance(self):
        ir = calculate_insulin_resistance(96, 11.4, 148)
        self.assertEqual(ir['homa_ir'], 2.7)
        self.assertAlmostEqual(ir['quicki'], 0.329, delta=0.002)
        self.assertAlmostEqual(ir['tyg'], 8.87, delta=0.05)

    def test_validation_rejects_zero_or_negative(self):
        with self.assertRaises(ValueError):
            calculate_bmr_all('M', 0, 170, 30)
        with self.assertRaises(ValueError):
            calculate_ckd_epi_2021('X', 40, 1.0)


if __name__ == '__main__':
    unittest.main()
