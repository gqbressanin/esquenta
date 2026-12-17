import type { ReactNode } from 'react';
import type { CategoriaId } from '../tipos';

/** Mão apontando para cima: o símbolo do jogo. A cor do vinco vem de --corte. */
export function Mao() {
  return (
    <svg className="mao" viewBox="0 0 100 132" aria-hidden="true">
      <g fill="currentColor" stroke="var(--corte, #07040c)" strokeWidth="4" strokeLinejoin="round">
        <rect x="38" y="108" width="50" height="22" rx="6" />
        <path d="M32 62c-6-8-14-12-20-8-6 3-6 10-2 16l20 30c5 8 10 12 20 12h26c12 0 20-9 20-21V66H32z" />
        <rect x="31" y="2" width="20" height="76" rx="10" />
        <rect x="49" y="44" width="18" height="36" rx="9" />
        <rect x="65" y="47" width="17" height="34" rx="8.5" />
        <rect x="80" y="52" width="16" height="30" rx="8" />
      </g>
    </svg>
  );
}

const corte = { stroke: 'var(--corte)', strokeWidth: 2, strokeLinecap: 'round', fill: 'none' } as const;
const furo = { fill: 'var(--corte)' } as const;

const DESENHOS: Record<CategoriaId, ReactNode> = {
  caos: (
    <>
      <path d="M15 11h3.2a2.8 2.8 0 0 1 2.8 2.8v2.4a2.8 2.8 0 0 1-2.8 2.8H15" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M4 8h12v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <circle cx="5.5" cy="6.5" r="3" />
      <circle cx="10" cy="5" r="3.5" />
      <circle cx="14.5" cy="6.5" r="3" />
      <path d="M8 12.5v5.5M12 12.5v5.5" {...corte} />
    </>
  ),
  'sem-vergonha': (
    <>
      <path d="M12 2C6.5 2 3 5.8 3 10.8c0 3 1.5 5.2 4 6.4V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2.8c2.5-1.2 4-3.4 4-6.4C21 5.8 17.5 2 12 2z" />
      <circle cx="8.3" cy="11" r="2.3" {...furo} />
      <circle cx="15.7" cy="11" r="2.3" {...furo} />
      <path d="M12 14.2v1.6M10.3 19v3M13.7 19v3" {...corte} strokeWidth={1.6} />
    </>
  ),
  amor: (
    <>
      <path d="M12 21.5C5 16.5 2 12.8 2 8.7 2 5.5 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.6C13 4 14.7 3 16.6 3 19.6 3 22 5.5 22 8.7c0 4.1-3 7.8-10 12.8z" />
      <path d="M12.4 4.5 9.8 9.3l4.2 2.6-3.4 3.6 1.6 6.5" {...corte} strokeLinejoin="round" />
    </>
  ),
  proibidao: (
    <g fill="none" stroke="currentColor" strokeWidth="2.8">
      <circle cx="6.8" cy="15.5" r="5" />
      <circle cx="17.2" cy="15.5" r="5" />
      <path d="M7.5 8.5 9 5.5h6l1.5 3" strokeLinejoin="round" strokeLinecap="round" />
    </g>
  ),
  humilhacao: (
    <>
      <circle cx="4.2" cy="10" r="3.7" />
      <circle cx="19.8" cy="10" r="3.7" />
      <circle cx="12" cy="13" r="8.5" />
      <path d="M12 0l3.5 6.5h-7z" />
      <circle cx="12" cy="13.2" r="2.2" {...furo} />
      <path d="M8.6 9.8v.6M15.4 9.8v.6M8 17c2 2.2 6 2.2 8 0" {...corte} />
    </>
  ),
  jogos: (
    <path d="M4 2h16l-2.2 19a1.2 1.2 0 0 1-1.2 1H7.4a1.2 1.2 0 0 1-1.2-1zM6.3 4l.5 4.5h10.4l.5-4.5z" fillRule="evenodd" />
  ),
  interesseiros: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M15.2 8.6C14.5 7.5 13.4 7 12 7c-1.9 0-3.2 1-3.2 2.5 0 3.5 6.6 1.5 6.6 5C15.4 16 14 17 12 17c-1.5 0-2.7-.6-3.4-1.7M12 5v14" {...corte} />
    </>
  ),
  personalidade: (
    <>
      <path d="M3 3.5c6 2 12 2 18 0V11c0 5.5-3.5 9.5-9 11.5C6.5 20.5 3 16.5 3 11z" />
      <path d="M6.5 10c1-1.2 2.7-1.2 3.7 0M13.8 10c1-1.2 2.7-1.2 3.7 0M8 14.5c2.2 2.8 5.8 2.8 8 0z" {...corte} strokeLinejoin="round" />
    </>
  ),
  'sem-limites': (
    <>
      <path d="M5.5 17v-3.5a6.5 6.5 0 0 1 13 0V17z" />
      <rect x="3" y="18" width="18" height="4" rx="1.5" />
      <path d="M12 1v3M3.5 4.5l2 2.2M20.5 4.5l-2 2.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M9 14.5a3 3 0 0 1 3-3" {...corte} />
    </>
  ),
};

export function IconeCategoria({ id }: { id: CategoriaId }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {DESENHOS[id]}
    </svg>
  );
}

export function Chama() {
  return (
    <svg viewBox="0 0 16 20" fill="currentColor" aria-hidden="true">
      <path d="M8.5 0c.6 3.3 6.5 6 6.5 12.2C15 17 12 20 8 20s-7-3-7-7.2c0-2.8 1.3-4.6 3-6.3.2 1.8.8 2.8 1.8 3.3C5.5 6.2 6.3 2.5 8.5 0z" />
    </svg>
  );
}

const linha = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const IconeFechar = () => (
  <svg viewBox="0 0 24 24" {...linha} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconeVoltar = () => (
  <svg viewBox="0 0 24 24" {...linha} aria-hidden="true"><path d="M14.5 5 7.5 12l7 7" /></svg>
);
