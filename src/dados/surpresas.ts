import type { SurpresaId } from '../tipos';

export interface Surpresa {
  id: SurpresaId;
  nome: string;
  regra: string;
}

export const SURPRESAS: Surpresa[] = [
  { id: 'vinganca', nome: 'Vingança', regra: 'Quem levou a última carta decide esta sem consultar ninguém.' },
  { id: 'cegas', nome: 'Voto às cegas', regra: 'Todo mundo fecha os olhos, conta até três e aponta. Só depois abre.' },
  { id: 'relampago', nome: 'Sem pensar', regra: 'Acabou a leitura, todo mundo aponta na hora. Quem demorar leva.' },
  { id: 'imunidade', nome: 'Imunidade', regra: 'Quem levou a última carta já sofreu o bastante. Está fora desta.' },
  { id: 'duasMaos', nome: 'Duas mãos', regra: 'Cada pessoa aponta para duas ao mesmo tempo.' },
  { id: 'defesa', nome: 'Direito de defesa', regra: 'Quem levar a carta tem 30 segundos para se explicar. Se convencer a roda, votem de novo.' },
];

export const SURPRESA = Object.fromEntries(SURPRESAS.map((s) => [s.id, s])) as Record<SurpresaId, Surpresa>;
