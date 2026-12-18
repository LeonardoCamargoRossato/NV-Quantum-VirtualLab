import {useState} from 'react';
import {InteractiveImage} from './InteractiveImage';
import {NavIcon} from './NavIcon';
import type {Page} from './StudyPages';
import './HomePage.css';

type Props={onNavigate:(page:Page)=>void};
const base=import.meta.env.BASE_URL;
const paths={
 illustration:base+'assets/home/hero/ScientificHero.svg',
 hardware:base+'assets/official/v1/presentation/DeviceV1Aligned.png',
};
const copy={
 pt:{
  eyebrow:'PLATAFORMA CIENTÍFICA ABERTA',
  title:'NV Quantum Virtual Lab',
  subtitle:'Quantum Sensing, Simulation & Scientific Research',
  description:'Plataforma científica aberta dedicada ao estudo de sensores quânticos baseados em centros NV em diamante, integrando instrumentação, fundamentos físicos, revisão científica e desenvolvimento de modelos computacionais.',
  explore:'Explorar Laboratório',learn:'Saiba Mais',author:'Sobre o Autor',
  research:'Áreas de pesquisa',researchCaption:'Dos componentes físicos à pesquisa científica, com rastreabilidade das fontes.',
  independent:'Projeto acadêmico independente · sem endosso institucional',
  topics:[
   ['Laboratório Virtual','Exploração do hardware real e de seus componentes.','explorar','Ativo'],
   ['Fundamentos Físicos','Centros NV, fluorescência e magnetometria quântica.','fundamentos','Disponível'],
   ['Revisão Científica','Artigos, análise cientométrica e patentes.','artigos','Disponível / patentes em breve'],
   ['Modelagem e Simulação','Modelos físicos, algoritmos e futuras simulações.','sobre','Planejado']
  ],
  figure:'Esquema conceitual: geometria ilustrativa e curva ODMR não experimental.',
  photo:'Uncut Gem V1 · fotografia da montagem real (Quantum Village, AGPL-3.0).'
 },
 en:{
  eyebrow:'OPEN SCIENTIFIC PLATFORM',
  title:'NV Quantum Virtual Lab',
  subtitle:'Quantum Sensing, Simulation & Scientific Research',
  description:'An open scientific platform dedicated to the study of diamond NV-center quantum sensors, integrating instrumentation, physical foundations, scientific literature, and computational model development.',
  explore:'Explore Laboratory',learn:'Learn More',author:'About the Author',
  research:'Research areas',researchCaption:'From real components to scientific research, with traceable sources.',
  independent:'Independent academic project · no institutional endorsement',
  topics:[
   ['Virtual Laboratory','Explore actual hardware and its components.','explorar','Available'],
   ['Physical Foundations','NV centers, fluorescence and quantum magnetometry.','fundamentos','Available'],
   ['Scientific Review','Papers, scientometrics and patents.','artigos','Available / patents coming soon'],
   ['Modeling & Simulation','Physical models, algorithms and future simulations.','sobre','Planned']
  ],
  figure:'Conceptual schematic: illustrative geometry and nonexperimental ODMR curve.',
  photo:'Uncut Gem V1 · photograph of the real setup (Quantum Village, AGPL-3.0).'
 }
} as const;
export function HomePage({onNavigate}:Props){
 const [lang,setLang]=useState<'pt'|'en'>('pt');
 const t=copy[lang];
 const icons=['explorar','fundamentos','artigos','modelo3d'] as const;
 return <main className="nv-home" id="nv-home-main">
  <div className="nv-home-inner">
   <header className="nv-home-header"><span className="nv-home-eyebrow"><span className="nv-home-status" aria-hidden="true"/>{t.eyebrow}</span><div role="group" aria-label="Language / Idioma" className="nv-home-language"><button type="button" aria-pressed={lang==='pt'} onClick={()=>setLang('pt')}>PT</button><button type="button" aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button></div></header>
   <section className="nv-home-hero" aria-label="NV Quantum Virtual Lab">
    <div className="nv-home-copy">
     <p className="nv-home-kicker">DIAMOND NV-CENTER RESEARCH</p>
     <h1>{t.title}</h1>
     <h2>{t.subtitle}</h2>
     <p className="nv-home-description">{t.description}</p>
     <div className="nv-home-actions">
      <button type="button" className="nv-action nv-action-primary" onClick={()=>onNavigate('explorar')}>{t.explore}<span aria-hidden="true">→</span></button>
      <button type="button" className="nv-action" onClick={()=>onNavigate('sobre')}>{t.learn}</button>
      <button type="button" className="nv-action" onClick={()=>onNavigate('autor')}>{t.author}</button>
     </div>
     <p className="nv-home-independent">{t.independent}</p>
    </div>
    <figure className="nv-home-visual">
      <div className="nv-home-figure"><InteractiveImage src={paths.illustration} alt="Diagrama científico esquemático de rede de diamante, defeito NV, excitação verde, fluorescência vermelha, campo magnético e curva ODMR ilustrativa" decoding="async" fetchPriority="high"/></div>
      <div className="nv-home-hardware"><InteractiveImage src={paths.hardware} alt="Fotografia real da montagem Uncut Gem V1 do projeto Quantum Village" loading="lazy"/><span>UNCUT GEM V1<br/><small>REAL HARDWARE</small></span></div>
      <figcaption>{t.figure}<br/>{t.photo}</figcaption>
    </figure>
   </section>
   <section className="nv-home-research" aria-labelledby="nv-research-heading"><div className="nv-home-section-head"><div><p className="nv-home-kicker">RESEARCH WORKSPACE</p><h2 id="nv-research-heading">{t.research}</h2></div><p>{t.researchCaption}</p></div>
    <div className="nv-home-cards">{t.topics.map(([title,description,target,status],index)=><button key={title} type="button" className="nv-home-card" onClick={()=>onNavigate(target as Page)}><span className="nv-home-card-head"><span className="nv-home-icon"><NavIcon name={icons[index]}/></span><span className={'nv-home-badge'+(index===3?' is-planned':'')}>{status}</span></span><strong>{title}</strong><span className="nv-home-card-description">{description}</span><span className="nv-home-card-arrow" aria-hidden="true">→</span></button>)}</div>
   </section>
  </div>
 </main>;
}
