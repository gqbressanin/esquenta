import type { CSSProperties, ReactNode } from 'react';
import { CATEGORIA } from '../dados/categorias';
import { NIVEL } from '../dados/niveis';
import { useTextoNaCaixa } from '../ganchos/useAjuste';
import type { CategoriaId, Nivel } from '../tipos';
import { Chama, IconeCategoria, Mao } from './Icones';

export const coresDa = (id: CategoriaId) =>
  ({ '--papel': CATEGORIA[id].cor, '--tinta': CATEGORIA[id].tinta, '--corte': CATEGORIA[id].cor }) as CSSProperties;

function Canto({ categoria, nivel }: { categoria: CategoriaId; nivel: Nivel }) {
  return (
    <div className="canto">
      <IconeCategoria id={categoria} />
      <span className="chamas">
        {Array.from({ length: nivel }, (_, i) => (
          <Chama key={i} />
        ))}
      </span>
    </div>
  );
}

interface PropsFrente {
  categoria: CategoriaId;
  nivel: Nivel;
  texto: string;
  /** Aviso impresso na carta, como "Escolham dois nomes". */
  selo?: ReactNode;
  className?: string;
}

/** Frente impressa: papel na cor da categoria e letra que engorda com a intensidade. */
export function FrenteCarta({ categoria, nivel, texto, selo, className = '' }: PropsFrente) {
  const ref = useTextoNaCaixa<HTMLDivElement>(texto, 46);
  return (
    <article className={`carta frente frente-${categoria} ${className}`} style={coresDa(categoria)}>
      <div className="marca-dagua">
        <IconeCategoria id={categoria} />
      </div>
      <header>
        <Canto categoria={categoria} nivel={nivel} />
        <span className="carta-categoria">
          {CATEGORIA[categoria].nome}
          <span className="oculto">, intensidade {NIVEL[nivel].nome}</span>
        </span>
      </header>
      <div className="carta-texto" ref={ref}>
        <p style={{ fontStretch: `${62 + nivel * 8}%`, fontWeight: 620 + nivel * 60 }}>{texto}</p>
      </div>
      <footer>
        {selo && <span className="selo">{selo}</span>}
        <div className="canto-invertido" aria-hidden="true">
          <Canto categoria={categoria} nivel={nivel} />
        </div>
      </footer>
    </article>
  );
}

/** Verso: uma roda de mãos, todas apontando para você. */
export function VersoCarta({ surpresa = false }: { surpresa?: boolean }) {
  return (
    <div className={`carta verso ${surpresa ? 'verso-surpresa' : ''}`} aria-hidden="true">
      <div className="roda">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} style={{ '--a': `${i * 36}deg` } as CSSProperties}>
            <Mao />
          </span>
        ))}
        <b>{surpresa ? '!' : '?'}</b>
      </div>
    </div>
  );
}

/** Carta que entra de costas e vira sozinha. */
export function CartaVirando({ surpresa, children }: { surpresa?: boolean; children: ReactNode }) {
  return (
    <div className="palco">
      <div className="mesa">
        <div className="virando">
          {children}
          <VersoCarta surpresa={surpresa} />
        </div>
      </div>
    </div>
  );
}
