export type Nivel = 1 | 2 | 3 | 4;

export type CategoriaId =
  | 'jogos'
  | 'caos'
  | 'sem-vergonha'
  | 'amor'
  | 'proibidao'
  | 'humilhacao'
  | 'interesseiros'
  | 'personalidade'
  | 'sem-limites';

/**
 * voto    a roda aponta para uma pessoa
 * dupla   a roda escolhe duas pessoas
 * leitor  quem leu a carta decide
 * desafio algo acontece na roda e define quem leva a carta
 * rodada  cada pessoa fala uma coisa, sem repetir; quem travar bebe
 * jogo    todos participam e a carta diz quem bebe
 */
export type TipoCarta = 'voto' | 'dupla' | 'leitor' | 'desafio' | 'rodada' | 'jogo';

export interface Carta {
  id: string;
  categoria: CategoriaId;
  nivel: Nivel;
  texto: string;
  /** Padrão: "voto". */
  tipo?: TipoCarta;
  /** Cartas especiais saem com frequência controlada. */
  especial?: boolean;
  /** Segunda pergunta de uma carta dupla. */
  continuacao?: string;
}

export interface Configuracao {
  categorias: CategoriaId[];
  nivel: Nivel;
  /** Cartas especiais e surpresas. */
  extras: boolean;
}

export type SurpresaId = 'vinganca' | 'cegas' | 'relampago' | 'imunidade' | 'duasMaos' | 'defesa';

export interface CartaNaMesa {
  id: string;
  surpresa: SurpresaId | null;
}

/** O baralho em uso. A carta do topo já está sorteada, mesmo de costas. */
export interface Mesa {
  versao: number;
  config: Configuracao;
  /** null = acabaram as cartas. */
  topo: CartaNaMesa | null;
  virada: boolean;
  /** 2 = segunda pergunta de uma carta dupla. */
  parte: 1 | 2;
  anterior: CartaNaMesa | null;
  usadas: string[];
  /** Cartas desde a última surpresa. */
  semSurpresa: number;
}
