"""Checks for the engine. The change-detection test uses made-up prices on purpose."""
import sqlite3, unittest
import engine as E

def item(**k):
    base = dict(id="x", brand="Test", title="Petite Wool Coat", link="https://example.com/x", price=30.0, rrp=120.0,
                currency="EUR", sizes_raw=["XS"], category="Outerwear", colour="black", material="Wool",
                care="", style="", petite_hint=True, available=True, image="", source="t")
    base.update(k); return base

class Sizes(unittest.TestCase):
    def test_maps(self):
        cases = {"2P": {"XS"}, "6P": {"S"}, "UK 4": {"XXS"}, "UK 8": {"S"}, "IT 38": {"XS"}, "W25": {"XS"},
                 "34": {"XS"}, "XXS": {"XXS"}, "PS": {"S"}, "UK 10": set(), "M": set()}
        for lab, want in cases.items():
            self.assertEqual(E.map_size(lab)[0], want, lab)
    def test_brand_specific(self):
        self.assertEqual(E.map_size("1", "ba&sh")[0], {"S"})
        self.assertEqual(E.map_size("N1", "Marc Cain")[0], {"S"})
    def test_range_needs_check(self):
        s, p, c = E.map_size("Petite 00–6 (check stock)")
        self.assertEqual(s, {"XXS", "XS", "S"}); self.assertTrue(p and c)

class Rule(unittest.TestCase):
    def test_seven_eleven(self):
        self.assertTrue(E.assess(item(price=36, rrp=120))["qualifies"])       # 70% off, 36 < 110
        self.assertFalse(E.assess(item(price=40, rrp=120))["qualifies"])      # 67% off
        self.assertTrue(E.assess(item(price=40, rrp=120))["near"])
        self.assertFalse(E.assess(item(price=112, rrp=500))["qualifies"])     # over 110
        self.assertFalse(E.assess(item(sizes_raw=["L"], petite_hint=False))["qualifies"])
        self.assertFalse(E.assess(item(available=False))["qualifies"])

class Changes(unittest.TestCase):
    def test_new_drop_gone_back(self):
        db = sqlite3.connect(":memory:")
        a, b = E.assess(item(id="a", price=30)), E.assess(item(id="b", price=33))
        c1 = E.record(db, [a, b], "2026-01-01")
        self.assertEqual(len(c1["new"]), 2)
        c2 = E.record(db, [E.assess(item(id="a", price=25))], "2026-01-02")   # a cheaper, b missing
        self.assertEqual([x["id"] for x in c2["drop"]], ["a"]); self.assertEqual(len(c2["gone"]), 1)
        c3 = E.record(db, [E.assess(item(id="a", price=25)), b], "2026-01-03")
        self.assertEqual([x["id"] for x in c3["back"]], ["b"]); self.assertEqual(c3["drop"], [])

class Matching(unittest.TestCase):
    def test_filters(self):
        it = {**E.assess(item(price=30, currency="EUR", care="Dry clean")), "_change": "new"}
        u = dict(sizes=["XS"], currency="CHF", max_price=100, avoid_care=["dry clean"])
        self.assertIsNone(E.score(it, u))
        u["avoid_care"] = []
        self.assertIsNotNone(E.score(it, u))
        self.assertIsNone(E.score(it, {**u, "sizes": ["S"]}))
        self.assertIsNone(E.score(it, {**u, "max_price": 20}))

class Adapters(unittest.TestCase):
    def test_google_merchant_csv(self):
        import tempfile, os
        csv_text = ("id,item_group_id,title,brand,link,price,sale_price,size,size_type,availability,color\n"
                    "1,g1,Petite Midi Dress,TestBrand,https://e.x/1,200.00 EUR,55.00 EUR,XS,petite,in stock,navy\n"
                    "2,g1,Petite Midi Dress,TestBrand,https://e.x/1,200.00 EUR,55.00 EUR,M,petite,in stock,navy\n"
                    "3,g1,Petite Midi Dress,TestBrand,https://e.x/1,200.00 EUR,55.00 EUR,S,petite,out of stock,navy\n")
        with tempfile.NamedTemporaryFile("w", suffix=".csv", delete=False) as f:
            f.write(csv_text)
        got = E.load_google_merchant({"name": "t", "path": f.name}); os.unlink(f.name)
        self.assertEqual(len(got), 1)
        a = E.assess(got[0])
        self.assertEqual(a["sizes"], ["XS"]); self.assertTrue(a["petite"] and a["qualifies"])

if __name__ == "__main__":
    unittest.main(verbosity=1)
