import type { ReactNode } from 'react';
import { IconeVoltar } from './Icones';

export function Cabecalho({ aoVoltar, children }: { aoVoltar: () => void; children?: ReactNode }) {
  return (
    <header className="cabecalho">
      <button type="button" className="redondo" aria-label="Voltar" onClick={aoVoltar}>
        <IconeVoltar />
      </button>
      <span>{children}</span>
    </header>
  );
}
