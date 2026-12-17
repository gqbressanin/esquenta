import type { Carta } from '../../tipos';
import amor from './amor.json';
import caos from './caos.json';
import encadeadas from './encadeadas.json';
import especiais from './especiais.json';
import humilhacao from './humilhacao.json';
import interesseiros from './interesseiros.json';
import jogos from './jogos.json';
import personalidade from './personalidade.json';
import proibidao from './proibidao.json';
import semLimites from './sem-limites.json';
import semVergonha from './sem-vergonha.json';

/** Para criar uma expansão: novo arquivo .json nesta pasta + uma linha aqui. */
export const CARTAS = [
  ...jogos,
  ...caos,
  ...semVergonha,
  ...amor,
  ...proibidao,
  ...humilhacao,
  ...interesseiros,
  ...personalidade,
  ...semLimites,
  ...especiais,
  ...encadeadas,
] as Carta[];

const porId = new Map(CARTAS.map((c) => [c.id, c]));

export function buscarCarta(id: string): Carta {
  const carta = porId.get(id);
  if (!carta) throw new Error(`Carta inexistente: ${id}`);
  return carta;
}

export const existeCarta = (id: string) => porId.has(id);
