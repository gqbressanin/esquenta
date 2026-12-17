import { useState } from 'react';
import { Botao, Folha, Logotipo } from '../componentes/basicos';
import { FrenteCarta, VersoCarta } from '../componentes/Carta';
import { useInstalar } from '../ganchos/useInstalar';
import { irPara } from '../ganchos/useRota';

export function Inicio({ baralhoAberto }: { baralhoAberto: boolean }) {
  const [ajuda, setAjuda] = useState(false);
  const instalar = useInstalar();
  return (
    <main className="tela inicio">
      <Logotipo />
      <p className="inicio-lema">Um celular, uma roda de amigos e ninguém sai inocente.</p>
      <div className="leque" aria-hidden="true">
        <div className="mesa">
          <VersoCarta />
          <VersoCarta surpresa />
          <FrenteCarta
            categoria="amor"
            nivel={2}
            texto="Duas da manhã, três cervejas e o nome do ex na tela. Quem já está digitando?"
          />
        </div>
      </div>
      <div className="acoes">
        {baralhoAberto && <Botao onClick={() => irPara('jogo')}>Continuar o baralho</Botao>}
        <Botao variante={baralhoAberto ? 'vazado' : 'cheio'} onClick={() => irPara('baralho')}>
          {baralhoAberto ? 'Novo baralho' : 'Jogar'}
        </Botao>
        <div className="acoes-linha">
          <Botao variante="texto" onClick={() => setAjuda(true)}>
            Como jogar
          </Botao>
          {instalar && (
            <Botao variante="texto" onClick={instalar}>
              Instalar
            </Botao>
          )}
        </div>
      </div>
      {ajuda && <ComoJogar aoFechar={() => setAjuda(false)} />}
    </main>
  );
}

function ComoJogar({ aoFechar }: { aoFechar: () => void }) {
  return (
    <Folha titulo="Como jogar" aoFechar={aoFechar}>
      <ol className="passos">
        <li>O celular é o baralho. Puxe uma carta e leia em voz alta.</li>
        <li>Contem até três. A roda inteira aponta, ao mesmo tempo, para quem combina com a carta.</li>
        <li>Quem receber mais dedos levou. Pode rir, acusar e exigir explicação.</li>
        <li>Passe o celular para a pessoa do lado. É a vez dela de puxar.</li>
      </ol>
      <dl className="regras">
        <dt>Saiu uma carta branca?</dt>
        <dd>É jogo de roda: ninguém vota, todo mundo participa e quem perder bebe. Vale água ou refrigerante.</dd>
        <dt>Empatou?</dt>
        <dd>Apontem de novo, só entre os empatados.</dd>
        <dt>Saiu uma carta vermelha?</dt>
        <dd>É surpresa: ela muda a regra daquela votação.</dd>
        <dt>Passou do ponto?</dt>
        <dd>Troque a carta. Ninguém precisa explicar o motivo.</dd>
      </dl>
    </Folha>
  );
}
