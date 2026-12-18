import {describe,it,expect} from 'vitest';
import {productStructure} from './ProductStructure';
import {navigationGroups,pageTitles} from './StudyPages';
import inventory from '../public/assets/home/hero/AssetInventory.json';
describe('LCR Start Style route and asset mapping',()=>{
 it('registers Home as an accessible first-class page without removing any direct route',()=>{
  expect(productStructure.find(x=>x.id==='inicio')).toMatchObject({route:'#inicio',label:'Início',navigation:'root'});
  expect(new Set(productStructure.map(x=>x.route)).size).toBe(Object.keys(pageTitles).length);
  for(const group of navigationGroups)for(const page of group.pages)
   expect(productStructure.find(x=>x.id===page.key)?.route).toBe('#'+page.key);
  for(const legacy of ['explorar','inventario','fluxo','guia','fundamentos','artigos','revisao','patentes','referencias','sobre','modelo3d','uncut-v2'])
   expect(productStructure.find(x=>x.id===legacy)?.route).toBe('#'+legacy);
 });
 it('ties visual assets to a stable Home ID and source',()=>{
  expect(productStructure.find(x=>x.id==='inicio')?.assetIds).toContain(inventory.asset_id);
  expect(inventory.page_id).toBe('inicio');
  expect(inventory.source).toMatch(/ScientificHeroSource\.svg$/);
  expect(inventory.published).toMatch(/ScientificHero\.svg$/);
  expect(inventory.original_preserved).toBe(true);
 });
});
