import type { Nivel } from '../tipos';

export interface InfoNivel {
  id: Nivel;
  nome: string;
  resumo: string;
  /** Largura e peso da letra: quanto mais quente, mais ela incha. */
  largura: number;
  peso: number;
}

export const NIVEIS: InfoNivel[] = [
  { id: 1, nome: 'Leve', resumo: 'Dá para jogar com o cunhado.', largura: 60, peso: 500 },
  { id: 2, nome: 'Ousado', resumo: 'Já começa a entregar gente.', largura: 82, peso: 650 },
  { id: 3, nome: 'Pesado', resumo: 'Sexo, polêmica e moral flexível.', largura: 108, peso: 780 },
  { id: 4, nome: 'Sem limites', resumo: 'Amanhã a gente vê se ainda se fala.', largura: 125, peso: 900 },
];

export const NIVEL = Object.fromEntries(NIVEIS.map((n) => [n.id, n])) as Record<Nivel, InfoNivel>;
