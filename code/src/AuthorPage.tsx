import {Out} from './StudyPages';
import {NavIcon} from './NavIcon';
export function AuthorPage(){
 return <div className="study-page nv-author-page">
  <div className="section-heading"><span className="overline">AUTORIA / PESQUISA ACADÊMICA INDEPENDENTE</span><h1>Sobre o Autor</h1><p>Responsável pelo desenvolvimento e documentação do NV Quantum Virtual Lab.</p></div>
  <section className="nv-author-profile"><div className="nv-author-avatar" aria-hidden="true"><NavIcon name="autor"/></div><div><h2>Leonardo Camargo Rossato</h2><p>Pesquisador em formação doutoral em Engenharia Eletrônica e Computação no Instituto Tecnológico de Aeronáutica (ITA), com formação em Física. Interesse em instrumentação, sensores quânticos, desenvolvimento de software e pesquisa científica aberta.</p><p>Este ambiente é uma iniciativa acadêmica independente. A referência à instituição indica contexto de formação, sem vínculo de representação ou endosso institucional ao projeto.</p><div className="action-strip"><Out href="https://leonardocamargorossato.github.io/LCR-SolutionsArchitecture-IA-Quantum/#/">Portfólio e projetos</Out><Out href="https://github.com/LeonardoCamargoRossato">GitHub do autor</Out></div></div></section>
 </div>;
}
