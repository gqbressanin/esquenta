import type { CategoriaId } from '../tipos';

export interface Categoria {
  id: CategoriaId;
  nome: string;
  resumo: string;
  /** Cor do papel da carta. */
  cor: string;
  /** Cor da tinta impressa sobre o papel. */
  tinta: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: 'jogos', nome: 'Jogos de roda', resumo: 'Todo mundo joga e quem perder bebe', cor: '#f3eeff', tinta: '#1a0b3d' },
  { id: 'caos', nome: 'Caos entre amigos', resumo: 'Amizades duvidosas e defeitos de estimação', cor: '#ffb63d', tinta: '#1d0f02' },
  { id: 'sem-vergonha', nome: 'Sem vergonha', resumo: 'Coisas que ninguém assume em voz alta', cor: '#c7b2ff', tinta: '#160a33' },
  { id: 'amor', nome: 'Amor e traição', resumo: 'Ex, recaída e contatinho salvo como encanador', cor: '#ff8fb0', tinta: '#2c0414' },
  { id: 'proibidao', nome: 'Proibidão', resumo: 'Sexo, fetiche e putaria em geral', cor: '#ff3344', tinta: '#210003' },
  { id: 'humilhacao', nome: 'Humilhação pública', resumo: 'Vexames com plateia e replay', cor: '#3fd9c4', tinta: '#01211d' },
  { id: 'interesseiros', nome: 'Interesseiros', resumo: 'Tudo tem preço, inclusive a amizade', cor: '#7fd46a', tinta: '#072104' },
  { id: 'personalidade', nome: 'Personalidade duvidosa', resumo: 'Mentira, ego e falsidade de alto nível', cor: '#7db0ff', tinta: '#03143a' },
  { id: 'sem-limites', nome: 'Sem limites', resumo: 'Só para quem tem muita intimidade', cor: '#1c1224', tinta: '#ffffff' },
];

export const CATEGORIA = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c])) as Record<
  CategoriaId,
  Categoria
>;
