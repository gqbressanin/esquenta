import { buscarCarta } from '../dados/cartas';
import { SURPRESAS } from '../dados/surpresas';
import type { CartaNaMesa, Configuracao, Mesa } from '../tipos';
import { sortear } from './aleatorio';
import { cartasDisponiveis, comprarCarta } from './baralho';

export const VERSAO_MESA = 1;

const PRIMEIRA_SURPRESA = 3;
const INTERVALO_SURPRESA = 4;
const CHANCE_SURPRESA = 0.3;

/** "vistas" são as cartas de outras noites, que o baralho deixa para o fim. */
export type Acao =
  | { tipo: 'virar' }
  | { tipo: 'segundaPergunta' }
  | { tipo: 'passar'; vistas: string[] }
  | { tipo: 'trocar'; vistas: string[] };

export function abrirBaralho(config: Configuracao, vistas: string[] = []): Mesa {
  const vazia: Mesa = {
    versao: VERSAO_MESA,
    config,
    topo: null,
    virada: false,
    parte: 1,
    anterior: null,
    usadas: [],
    semSurpresa: 0,
  };
  return puxar(vazia, vistas);
}

export const temSegundaPergunta = (m: Mesa) =>
  m.parte === 1 && m.topo !== null && Boolean(buscarCarta(m.topo.id).continuacao);

/** Cartas ainda de costas. */
export const cartasNoMonte = (m: Mesa) =>
  cartasDisponiveis(m.config).length - m.usadas.length + (m.topo && !m.virada ? 1 : 0);

export function reduzirMesa(m: Mesa, a: Acao): Mesa {
  if (!m.topo) return m;
  switch (a.tipo) {
    case 'virar':
      return { ...m, virada: true };
    case 'segundaPergunta':
      return m.virada && temSegundaPergunta(m) ? { ...m, parte: 2 } : m;
    case 'passar':
      return m.virada ? { ...puxar(m, a.vistas), anterior: m.topo, virada: false } : m;
    case 'trocar': {
      if (!m.virada) return m;
      const nova = puxar(m, a.vistas);
      return { ...nova, virada: nova.topo !== null };
    }
  }
}

function puxar(m: Mesa, vistas: string[]): Mesa {
  const carta = comprarCarta(m.config, { usadas: m.usadas, vistas });
  if (!carta) return { ...m, topo: null, parte: 1 };
  // Surpresas mudam o jeito de votar, por isso só entram em cartas comuns de votação.
  const surpresa = !carta.especial && (carta.tipo ?? 'voto') === 'voto' && cabeSurpresa(m) ? sortear(SURPRESAS).id : null;
  const topo: CartaNaMesa = { id: carta.id, surpresa };
  return {
    ...m,
    topo,
    parte: 1,
    usadas: [...m.usadas, carta.id],
    semSurpresa: surpresa ? 0 : m.semSurpresa + 1,
  };
}

const cabeSurpresa = (m: Mesa) =>
  m.config.extras &&
  m.usadas.length + 1 >= PRIMEIRA_SURPRESA &&
  m.semSurpresa >= Math.min(INTERVALO_SURPRESA, m.usadas.length) &&
  Math.random() < CHANCE_SURPRESA;
