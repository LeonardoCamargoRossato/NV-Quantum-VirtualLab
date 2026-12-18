"""LCR Asset Standard 1.4: source, published version, provenance and structure."""
import json
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

class HomeAssetsTests(unittest.TestCase):
    def test_svg_hero_source_optimized_and_licensed_hardware(self):
        manifest=json.loads((ROOT/'public/assets/home/hero/AssetInventory.json').read_text(encoding='utf-8'))
        src=ROOT.parent/manifest['source']
        published=ROOT.parent/manifest['published']
        hardware=ROOT.parent/manifest['hardware_photo']['path']
        self.assertTrue(src.is_file())
        self.assertTrue(published.is_file())
        self.assertTrue(hardware.is_file())
        self.assertLess(published.stat().st_size,src.stat().st_size)
        svg=ET.parse(published).getroot()
        self.assertTrue(svg.tag.endswith('svg'))
        self.assertEqual(svg.attrib['viewBox'],'0 0 840 650')
        tags={item.tag.rsplit('}',1)[-1] for item in svg.iter()}
        self.assertFalse({'script','foreignObject','image'} & tags)
        self.assertEqual(manifest['page_id'],'inicio')
        self.assertIn('AGPL',manifest['hardware_photo']['license'])
        self.assertIn('not experimental',manifest['physical_limits'])

    def test_start_style_does_not_mutate_original_hardware(self):
        data=(ROOT/'src/HomePage.tsx').read_text(encoding='utf-8')
        self.assertIn('assets/official/v1/presentation/DeviceV1Aligned.png',data)
        self.assertIn('InteractiveImage',data)
        self.assertIn('Planejado',data)
        self.assertIn("onNavigate('explorar')",data)
