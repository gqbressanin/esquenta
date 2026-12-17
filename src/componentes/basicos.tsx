import { useEffect, useRef, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { IconeFechar } from './Icones';

interface PropsBotao extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: 'cheio' | 'claro' | 'vazado' | 'texto';
}

export function Botao({ variante = 'cheio', className = '', ...resto }: PropsBotao) {
  return <button type="button" className={`botao botao-${variante} ${className}`} {...resto} />;
}

/** Calor de cada letra, de 0 (roxa e estreita) a 1 (vermelha e larga). As linhas se encaixam ao contrário. */
const LINHAS_DO_LOGOTIPO = [
  { texto: 'ESQUENTA', calor: (p: number) => p },
  { texto: 'MA$$ONICO', calor: (p: number) => 1 - p },
];

export function Logotipo() {
  return (
    <h1 className="logotipo" aria-label="Esquenta Ma$$onico">
      {LINHAS_DO_LOGOTIPO.map(({ texto, calor }) => (
        <span key={texto} className="logotipo-linha" aria-hidden="true">
          {[...texto].map((letra, i) => (
            <span
              key={i}
              className={letra === '$' ? 'cifrao' : undefined}
              style={{ '--i': i, '--calor': calor(i / (texto.length - 1)) } as CSSProperties}
            >
              {letra}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/** Painel que sobe do rodapé. Usa <dialog>, com foco e Esc nativos. */
export function Folha({ titulo, aoFechar, children }: { titulo: string; aoFechar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="folha"
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault();
        aoFechar();
      }}
      onClick={(e) => e.target === ref.current && aoFechar()}
    >
      <div className="folha-miolo">
        <header>
          <h2>{titulo}</h2>
          <button type="button" className="redondo" aria-label="Fechar" onClick={aoFechar}>
            <IconeFechar />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export function Chave({ rotulo, detalhe, ligada, aoMudar }: { rotulo: string; detalhe?: string; ligada: boolean; aoMudar: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={ligada} className="chave" onClick={aoMudar}>
      <span>
        <strong>{rotulo}</strong>
        {detalhe && <small>{detalhe}</small>}
      </span>
      <i aria-hidden="true" />
    </button>
  );
}
