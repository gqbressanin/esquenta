import { useSyncExternalStore } from 'react';

const ROTAS = ['inicio', 'baralho', 'jogo'] as const;
export type Rota = (typeof ROTAS)[number];

/** Rotas em hash (#/jogo): o GitHub Pages nunca vê o caminho, então não existe 404. */
const ler = (): Rota => {
  const alvo = location.hash.replace(/^#\/?/, '');
  return ROTAS.find((r) => r === alvo) ?? 'inicio';
};

const assinar = (avisar: () => void) => {
  addEventListener('hashchange', avisar);
  return () => removeEventListener('hashchange', avisar);
};

export function irPara(rota: Rota, { substituir = false } = {}) {
  const hash = `#/${rota}`;
  if (substituir) location.replace(hash);
  else location.hash = hash;
}

export const useRota = () => useSyncExternalStore(assinar, ler);
