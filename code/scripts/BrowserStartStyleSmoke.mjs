import {chromium} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:940}});
const base=process.env.APP_URL||'http://127.0.0.1:4173/NV-Quantum-VirtualLab/';
const shots=process.env.SCREENSHOT_DIR||'/tmp/nvlab-start-style';mkdirSync(shots,{recursive:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
async function visit(hash=''){await page.goto(base+(hash?'#'+hash:''),{waitUntil:'domcontentloaded'});await page.waitForTimeout(120)}
async function home(){await page.getByRole('heading',{name:'NV Quantum Virtual Lab',exact:true}).waitFor()}
try{
 await visit();await home();
 assert.equal(new URL(page.url()).hash,'');
 assert(await page.getByRole('button',{name:'Início',exact:true}).isVisible());
 assert(await page.getByText('Quantum Sensing, Simulation & Scientific Research').isVisible());
 assert(await page.getByText('Plataforma científica aberta dedicada',{exact:false}).isVisible());
 const graphic=page.locator('.nv-home-figure img');await graphic.waitFor();
 await page.waitForFunction(()=>{const im=document.querySelector('.nv-home-figure img');return im&&im.complete&&im.naturalWidth===840&&im.naturalHeight===650});
 assert.equal(await page.locator('.nv-home-card').count(),4);
 assert(await page.getByText('Planejado',{exact:true}).isVisible());
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'desktop overflow');
 await page.screenshot({path:join(shots,'StartDesktopAfter.png'),fullPage:true});
 await page.locator('.nv-home-figure .image-trigger').click();
 await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'EN',exact:true}).click();
 assert(await page.getByText('An open scientific platform dedicated',{exact:false}).isVisible());
 await page.screenshot({path:join(shots,'StartEnglishAfter.png'),fullPage:true});
 await page.getByRole('button',{name:'About the Author'}).click();
 await page.getByRole('heading',{name:'Sobre o Autor'}).waitFor();
 assert.equal(new URL(page.url()).hash,'#autor');
 assert(await page.getByRole('link',{name:/Portfólio e projetos/}).count());
 await visit('inicio');await home();
 await page.getByRole('button',{name:'Saiba Mais',exact:true}).click();
 await page.getByRole('heading',{name:'Sobre o Projeto'}).waitFor();
 await visit('inicio');await home();
 await page.getByRole('button',{name:'Explorar Laboratório',exact:true}).click();
 await page.getByRole('heading',{name:'Explorar',exact:true}).waitFor();
 await page.screenshot({path:join(shots,'LegacyExploreDesktopAfter.png'),fullPage:true});
 for(const hash of ['explorar','inventario','fluxo','guia','fundamentos','artigos','revisao','patentes','referencias','sobre','modelo3d','uncut-v2']){
   await visit(hash);assert.equal(new URL(page.url()).hash,'#'+hash);
 }
 await page.setViewportSize({width:390,height:844});
 await visit();await home();
 assert(await graphic.evaluate(el=>el.complete&&el.naturalWidth>0));
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow');
 await page.screenshot({path:join(shots,'StartMobileAfter.png'),fullPage:true});
 await page.getByRole('button',{name:'Abrir menu lateral'}).click();
 await page.getByRole('button',{name:'Início',exact:true}).click();await home();
 await page.getByRole('button',{name:'Explorar Laboratório',exact:true}).click();
 await page.getByRole('heading',{name:'Explorar',exact:true}).waitFor();
 await page.screenshot({path:join(shots,'LegacyExploreMobileAfter.png'),fullPage:true});
 assert.deepEqual(errors,[]);
 console.log('PASS FF-01–FF-12: home, scientific assets, bilingual text, links, all legacy deep links, desktop/mobile and console.');
}finally{await browser.close()}
