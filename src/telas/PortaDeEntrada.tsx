import { useState } from 'react';
import { Botao, Logotipo } from '../componentes/basicos';

export function PortaDeEntrada({ aoEntrar }: { aoEntrar: () => void }) {
  const [barrado, setBarrado] = useState(false);
  return (
    <main className="tela porta">
      <Logotipo />
      <div className="porta-texto">
        <h2>{barrado ? 'Então a festa fica para depois.' : 'Só entra quem já fez 18.'}</h2>
        <p>
          {barrado
            ? 'O Esquenta Ma$$onico é exclusivo para maiores de idade. Volta quando chegar a hora.'
            : 'Aqui tem sexo, palavrão, traição e amizade em risco. Tudo em tom de piada, entre adultos que toparam jogar. Se uma carta passar do ponto para alguém, pulem.'}
        </p>
      </div>
      <div className="acoes">
        {barrado ? (
          <Botao variante="vazado" onClick={() => setBarrado(false)}>
            Toquei errado
          </Botao>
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
