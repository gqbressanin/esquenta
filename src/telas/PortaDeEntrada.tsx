import { useState } from 'react';
import { Botao } from '../componentes/basicos';
import { FundoDeFotos } from '../componentes/FundoDeFotos';

interface Props {
  /** Quem já confirmou a idade neste aparelho só precisa entrar. */
  idadeConfirmada: boolean;
  aoEntrar: () => void;
}

export function PortaDeEntrada({ idadeConfirmada, aoEntrar }: Props) {
  const [barrado, setBarrado] = useState(false);
  return (
    <main className="tela porta">
      <FundoDeFotos />
      <h1 className="porta-titulo">{barrado ? 'Volta quando fizer 18' : 'Bem-vindo'}</h1>
      <div className="acoes">
        {barrado ? (
          <Botao variante="vazado" onClick={() => setBarrado(false)}>
            Toquei errado
          </Botao>
        ) : idadeConfirmada ? (
          <Botao onClick={aoEntrar}>Entrar</Botao>
        ) : (
          <>
            <Botao onClick={aoEntrar}>Tenho 18 ou mais</Botao>
            <Botao variante="texto" onClick={() => setBarrado(true)}>
              Ainda não tenho
            </Botao>
          </>
        )}
      </div>
    </main>
  );
}
