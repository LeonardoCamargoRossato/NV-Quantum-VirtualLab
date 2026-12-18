import type {Page} from './StudyPages';
/** Stroke-only LCR navigation icons: local, accessible, consistently sized. */
type Name=Page|'laboratorio'|'estudo'|'bibliografia'|'menu'|'down'|'previous'|'next';
const paths:Record<Name,string>={
 menu:'M4 6h16M4 12h16M4 18h16',
 down:'m6 9 6 6 6-6',
 previous:'m15 5-7 7 7 7',
 next:'m9 5 7 7-7 7',
 inicio:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
 explorar:'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20ZM12 12m-7 0a7 3 0 1 0 14 0a7 3 0 1 0-14 0M12 12m-3.5 0a3.5 7 60 1 0 7 0a3.5 7 60 1 0-7 0M12 10.7v2.6',
 inventario:'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
 fluxo:'M4 6h6v5h7M14 8l3 3-3 3M4 18h16M4 15v6',
 guia:'M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM20 4h-4a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h4z',
 'uncut-v2':'M4 6h16v12H4zM8 2v4M16 2v4M8 18v4M16 18v4',
 modelo3d:'M12 2 21 7v10l-9 5-9-5V7zM12 12l9-5M12 12 3 7M12 12v10',
 fundamentos:'M12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M3 12c0-7 18-7 18 0s-18 7-18 0M7.5 4c6-3 14 12 9 16S2 8 7.5 4',
 artigos:'M6 2h9l5 5v15H6zM15 2v6h5M9 12h8M9 16h8',
 revisao:'M4 20V11M10 20V5M16 20v-9M22 20V2M2 21h22',
 patentes:'M7 2h8l5 5v14H7zM15 2v6h5M10 12h7M10 15h5M15 19l2-1 2 1v-4h-4z',
 referencias:'M4 4h12v12H4zM9 9h11v11H9zM12 12h5',
 sobre:'M12 10v7M12 7h.01M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20',
 autor:'M12 11a4 4 0 1 0 0-8 4 4 0 1 0 0 8M4 21v-2a8 8 0 0 1 16 0v2z',
 laboratorio:'M12 12m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M3 12c0-7 18-7 18 0s-18 7-18 0M7.5 4c6-3 14 12 9 16S2 8 7.5 4',
 estudo:'M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM20 4h-4a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h4z',
 bibliografia:'M6 2h9l5 5v15H6zM15 2v6h5M9 12h8M9 16h8'
};
export function NavIcon({name}:{name:Name}) {
 return <svg className="lcr-nav-svg" aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
