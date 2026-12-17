import { CARTAS } from '../dados/cartas';
import type { Carta, CategoriaId, Configuracao, Nivel } from '../tipos';
import { sortearComPeso } from './aleatorio';

/** Chance de uma carta especial quando existe alguma disponível. */
const CHANCE_ESPECIAL = 0.2;

/** Peso pela distância até a intensidade escolhida: "Pesado" sai quase todo pesado. */
const PESO_POR_DISTANCIA = [10, 4, 1, 0.25];

export function cartasDisponiveis(config: Configuracao): Carta[] {
  return CARTAS.filter(
    (c) =>
      config.categorias.includes(c.categoria) && c.nivel <= config.nivel && (config.extras || !c.especial),
  );
}

interface OpcoesCompra {
  /** Já saíram deste baralho: não voltam. */
  usadas: readonly string[];
  /** Saíram em outras noites: ficam para o fim. */
  vistas?: readonly string[];
}

/** Jogos animam a roda toda, por isso saem o dobro das outras categorias. */
const pesoDaCategoria = (id: CategoriaId) => (id === 'jogos' ? 2 : 1);

/** Nos jogos a intensidade só limita: os leves também têm graça numa noite pesada. */
const pesoDaCarta = (c: Carta, nivel: Nivel) =>
  c.categoria === 'jogos' ? 1 : (PESO_POR_DISTANCIA[nivel - c.nivel] ?? 0);

/** Próxima carta, ou null quando o baralho acabou. */
export function comprarCarta(config: Configuracao, { usadas, vistas = [] }: OpcoesCompra): Carta | null {
  const restantes = cartasDisponiveis(config).filter((c) => !usadas.includes(c.id));
  if (!restantes.length) return null;
  const ineditas = restantes.filter((c) => !vistas.includes(c.id));
  const opcoes = ineditas.length ? ineditas : restantes;

  const especiais = opcoes.filter((c) => c.especial);
  const comuns = opcoes.filter((c) => !c.especial);
  const querEspecial = !comuns.length || (especiais.length > 0 && Math.random() < CHANCE_ESPECIAL);
  const grupo = querEspecial ? especiais : comuns;

  // Sorteia a categoria antes da carta, para nenhuma dominar a noite.
  const categoria = sortearComPeso([...new Set(grupo.map((c) => c.categoria))], pesoDaCategoria);
  return sortearComPeso(
    grupo.filter((c) => c.categoria === categoria),
    (c) => pesoDaCarta(c, config.nivel),
  );
}
