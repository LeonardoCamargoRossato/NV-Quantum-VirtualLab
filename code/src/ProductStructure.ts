import {pageTitles,navigationGroups,type Page} from './StudyPages';
/** Derived Product Structure Mapping: one canonical Page ID and route table. */
const assets:Partial<Record<Page,readonly string[]>>={
 inicio:['home-hero-nv-scientific-illustration'],
};
export const productStructure=(Object.keys(pageTitles) as Page[]).map(id=>({
 id,
 route:'#'+id,
 label:pageTitles[id],
 navigation:id==='inicio'?'root':navigationGroups[0].pages.some(p=>p.key===id)?'laboratorio':navigationGroups[1].pages.some(p=>p.key===id)?'estudo-pesquisa':'laboratorio-futuro-ou-revisao',
 assetIds:assets[id]??[],
}));
