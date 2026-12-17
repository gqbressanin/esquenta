import { existeCarta } from '../dados/cartas';
import { CATEGORIA, CATEGORIAS } from '../dados/categorias';
import { VERSAO_MESA } from '../motor/mesa';
import type { Configuracao, Mesa } from '../tipos';

const PREFIXO = 'esquenta:';
/** Cartas lembradas entre uma noite e outra, para não repetir pergunta toda semana. */
const MAX_VISTAS = 160;

function ler<T>(chave: string, padrao: T, valido: (v: any) => boolean): T {
  try {
    const bruto = localStorage.getItem(PREFIXO + chave);
    if (bruto === null) return padrao;
    const valor = JSON.parse(bruto);
    return valido(valor) ? valor : padrao;
  } catch {
    return padrao;
  }
}

function gravar(chave: string, valor: unknown) {
  try {
    if (valor === null) localStorage.removeItem(PREFIXO + chave);
    else localStorage.setItem(PREFIXO + chave, JSON.stringify(valor));
  } catch {
    // Navegação privada ou armazenamento cheio: o jogo segue sem salvar.
  }
}

export const CONFIG_PADRAO: Configuracao = {
  categorias: CATEGORIAS.filter((c) => c.id !== 'sem-limites').map((c) => c.id),
  nivel: 2,
  extras: true,
};

const ehBooleano = (v: unknown) => typeof v === 'boolean';

const configValida = (v: any) =>
  Array.isArray(v?.categorias) &&
  v.categorias.every((c: string) => c in CATEGORIA) &&
  [1, 2, 3, 4].includes(v.nivel) &&
  ehBooleano(v.extras);

/** Descarta baralhos de versões antigas ou com cartas que não existem mais. */
const mesaValida = (v: any) =>
  v?.versao === VERSAO_MESA &&
  configValida(v.config) &&
  Array.isArray(v.usadas) &&
  [v.topo, v.anterior].every((c) => c === null || existeCarta(c?.id));

export const armazenamento = {
  maiorDeIdade: {
    ler: () => ler('maior18', false, ehBooleano),
    gravar: (v: boolean) => gravar('maior18', v),
  },
  /** A abertura aparece uma vez por visita: recarregar no meio do jogo não volta para ela. */
  entrada: {
    ler: () => {
      try {
        return sessionStorage.getItem(PREFIXO + 'entrou') === 'true' && armazenamento.maiorDeIdade.ler();
      } catch {
        return false;
      }
    },
    gravar: () => {
      try {
        sessionStorage.setItem(PREFIXO + 'entrou', 'true');
      } catch {
        // Sem armazenamento, a abertura só volta a aparecer ao recarregar.
      }
    },
  },
  som: {
    ler: () => ler('som', true, ehBooleano),
    gravar: (v: boolean) => gravar('som', v),
  },
  config: {
    ler: () => ler<Configuracao>('config', CONFIG_PADRAO, configValida),
    gravar: (v: Configuracao) => gravar('config', v),
  },
  mesa: {
    ler: () => ler<Mesa | null>('mesa', null, mesaValida),
    gravar: (v: Mesa | null) => gravar('mesa', v),
  },
  vistas: {
    ler: () => ler<string[]>('vistas', [], Array.isArray),
    adicionar: (id: string) => {
      const outras = armazenamento.vistas.ler().filter((v) => v !== id);
      gravar('vistas', [...outras, id].slice(-MAX_VISTAS));
    },
  },
};
