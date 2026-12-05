"""Garante que LCR_START distribua skills e normas sem copiar ADRs históricos."""

import json
import sys
import xml.etree.ElementTree as ET
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from lcr_start import SOURCE_ROOT, bootstrap, template_files  # noqa: E402


class LcrStartTests(unittest.TestCase):
    def test_template_includes_adr_rules_but_not_old_decisions(self):
        paths = {relative for _src, relative in template_files(SOURCE_ROOT)}
        self.assertIn("documentation/decision-archive/LCR_ADR_GUARDRAILS.md", paths)
        self.assertIn(".agents/skills/lcr-adr-generator/SKILL.md", paths)
        self.assertIn(".agents/skills/lcr-adr-generator/templates/AdrTemplate.md", paths)
        self.assertIn(".agents/skills/lcr-prompt-generator/SKILL.md", paths)
        self.assertFalse(any(path.startswith("documentation/decision-archive/ADR-")
                             for path in paths))

    def test_bootstrap_copies_adr_policy(self):
        with tempfile.TemporaryDirectory() as tmp:
            destination = Path(tmp) / "TesteProjeto"
            created, skipped = bootstrap(SOURCE_ROOT, destination)
            self.assertGreater(created, 0)
            self.assertEqual(skipped, 0)
            self.assertTrue((destination /
                             "documentation/decision-archive/LCR_ADR_GUARDRAILS.md").is_file())
            self.assertTrue((destination /
                             ".agents/skills/lcr-adr-generator/SKILL.md").is_file())

    def test_ux_catalog_bootstrap_and_preservation(self):
        with tempfile.TemporaryDirectory() as tmp:
            destination = Path(tmp) / "TesteProjeto"
            bootstrap(SOURCE_ROOT, destination)
            base = destination / "code/public/assets/icons"
            catalog = json.loads((base / "IconCatalog.json").read_text(encoding="utf-8"))
            ids = [entry["id"] for entry in catalog["icons"]]
            self.assertEqual(len(ids), 21)
            self.assertEqual(len(set(ids)), len(ids))
            for entry in catalog["icons"]:
                self.assertTrue(entry["pt"] and entry["en"] and entry["description"])
                svg = ET.parse(base / entry["file"]).getroot()
                self.assertEqual(svg.attrib["viewBox"], "0 0 24 24")
                self.assertEqual(len(svg.findall("{http://www.w3.org/2000/svg}path")), 1)
            self.assertTrue((destination / "documentation/LCR_USER_EXPERIENCE_STANDARD.md").is_file())
            target = base / "Menu.svg"
            target.write_text("preservado", encoding="utf-8")
            bootstrap(SOURCE_ROOT, destination)
            self.assertEqual(target.read_text(encoding="utf-8"), "preservado")


if __name__ == "__main__":
    unittest.main()
