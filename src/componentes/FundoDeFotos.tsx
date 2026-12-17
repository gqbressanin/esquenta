import { useEffect, useState, type CSSProperties } from 'react';
import { FOTOS } from '../dados/fotos';

const DURACAO_MS = 5000;
const DURACAO_LARGA_MS = 8000;

/** Fotos do grupo em tela cheia, trocando sozinhas. Só a atual e as vizinhas ficam na página. */
export function FundoDeFotos() {
  const [atual, setAtual] = useState(0);
  const total = FOTOS.length;

  useEffect(() => {
    const espera = FOTOS[atual]?.larga ? DURACAO_LARGA_MS : DURACAO_MS;
    const id = setTimeout(() => setAtual((atual + 1) % total), espera);
    return () => clearTimeout(id);
  }, [atual, total]);

  const anterior = (atual + total - 1) % total;
  const proxima = (atual + 1) % total;

  return (
    <div className="fotos" aria-hidden="true">
      {FOTOS.map(({ src, foco = 50, larga }, i) => {
        if (i !== atual && i !== anterior && i !== proxima) return null;
        const estado = i === atual ? 'atual' : i === anterior ? 'anterior' : 'proxima';
        return (
          <img
            key={src}
            src={src}
            alt=""
            className={`foto foto-${estado} ${larga ? 'foto-larga' : ''}`}
            style={{ '--foco': `${foco}%` } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
