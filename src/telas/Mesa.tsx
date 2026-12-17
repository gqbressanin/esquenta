import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react';
import { Botao } from '../componentes/basicos';
import { Cabecalho } from '../componentes/Cabecalho';
import { CartaVirando, FrenteCarta, VersoCarta } from '../componentes/Carta';
import { buscarCarta } from '../dados/cartas';
import { SURPRESA } from '../dados/surpresas';
import { som } from '../ganchos/som';
import { irPara } from '../ganchos/useRota';
import { useTelaAcordada } from '../ganchos/useTelaAcordada';
import { cartasNoMonte, temSegundaPergunta, type Acao } from '../motor/mesa';
import { armazenamento } from '../persistencia/armazenamento';
import type { CartaNaMesa, Mesa as EstadoMesa } from '../tipos';

interface Props {
  mesa: EstadoMesa;
  agir: (a: Acao) => void;
  aoEmbaralhar: () => void;
}

export function Mesa({ mesa, agir, aoEmbaralhar }: Props) {
  const [revendo, setRevendo] = useState(false);
  useTelaAcordada();

  const { topo, anterior, virada, parte } = mesa;
  const restam = cartasNoMonte(mesa);
  const vistas = () => armazenamento.vistas.ler();

  const puxar = () => {
    som.virar();
    agir({ tipo: 'virar' });
  };
  const passar = () => agir({ tipo: 'passar', vistas: vistas() });

  let conteudo: ReactNode;
  if (revendo && anterior) {
    conteudo = (
      <>
        <CartaVirando>
          <Frente carta={anterior} />
        </CartaVirando>
        <Regra carta={anterior} />
        <div className="acoes">
          <Botao onClick={() => setRevendo(false)}>Voltar ao monte</Botao>
        </div>
      </>
    );
  } else if (!topo) {
    conteudo = (
      <>
        <div className="fim">
          <h1 className="titulo titulo-enorme">Acabou o baralho.</h1>
          <p>Vocês leram tudo. Se ainda estão se falando, embaralhem de novo ou subam a intensidade.</p>
        </div>
        <div className="acoes">
          <Botao onClick={aoEmbaralhar}>Embaralhar de novo</Botao>
          <Botao variante="vazado" onClick={() => irPara('baralho')}>
            Mudar as cartas
          </Botao>
        </div>
      </>
    );
  } else if (!virada) {
    conteudo = (
      <>
        {topo.surpresa && (
          <div className="surpresa">
            <h2>Surpresa: {SURPRESA[topo.surpresa].nome}</h2>
            <p>{SURPRESA[topo.surpresa].regra}</p>
          </div>
        )}
        <button type="button" className="monte" onClick={puxar} aria-label="Puxar carta do monte" tabIndex={-1}>
          <span className="mesa">
            {restam > 2 && <VersoCarta />}
            {restam > 1 && <VersoCarta />}
            <VersoCarta surpresa={topo.surpresa !== null} />
          </span>
        </button>
        <div className="acoes">
          <Botao onClick={puxar}>Puxar carta</Botao>
          {anterior && (
            <Botao variante="texto" onClick={() => setRevendo(true)}>
              Rever a última
            </Botao>
          )}
        </div>
      </>
    );
  } else {
    conteudo = (
      <CartaNaMao key={`${topo.id}-${parte}`} aoJogarFora={passar}>
        {(jogarFora) => ({
          carta: (
            <CartaVirando surpresa={topo.surpresa !== null}>
              <Frente carta={topo} parte={parte} />
            </CartaVirando>
          ),
          resto: (
            <>
              <Regra carta={topo} />
              <div className="acoes">
                {temSegundaPergunta(mesa) ? (
                  <Botao
                    onClick={() => {
                      som.virar();
                      agir({ tipo: 'segundaPergunta' });
                    }}
                  >
                    Segunda pergunta
                  </Botao>
                ) : (
                  <Botao onClick={jogarFora}>Passar o celular</Botao>
                )}
                <Botao
                  variante="texto"
                  onClick={() => {
                    som.virar();
                    agir({ tipo: 'trocar', vistas: vistas() });
                  }}
                >
                  Trocar esta carta
                </Botao>
              </div>
            </>
          ),
        })}
      </CartaNaMao>
    );
  }

  return (
    <main className="tela jogo">
      <Cabecalho aoVoltar={() => irPara('inicio')}>
        {restam === 0 ? 'Monte vazio' : restam === 1 ? '1 carta no monte' : `${restam} cartas no monte`}
      </Cabecalho>
      {conteudo}
    </main>
  );
}

const SELO = { voto: null, dupla: 'Escolham dois nomes', leitor: 'Quem leu decide', desafio: 'Desafio', rodada: 'Quem travar bebe', jogo: 'Todo mundo joga' };

function Frente({ carta, parte = 1 }: { carta: CartaNaMesa; parte?: 1 | 2 }) {
  const { categoria, nivel, texto, continuacao, tipo = 'voto' } = buscarCarta(carta.id);
  const selo = carta.surpresa
    ? SURPRESA[carta.surpresa].nome
    : continuacao
      ? `Carta dupla, pergunta ${parte}`
      : SELO[tipo];
  return (
    <FrenteCarta
      categoria={categoria}
      nivel={nivel}
      texto={parte === 2 && continuacao ? continuacao : texto}
      selo={selo}
    />
  );
}

function Regra({ carta }: { carta: CartaNaMesa }) {
  const regra = carta.surpresa
    ? SURPRESA[carta.surpresa].regra
    : buscarCarta(carta.id).tipo === 'rodada' && 'Quem leu começa e a vez roda. Travou, errou ou repetiu, bebe.';
  return regra && <p className="regra">{regra}</p>;
}

const DISTANCIA_PARA_JOGAR = 90;
const DURACAO_SAIDA_MS = 230;

interface PropsMao {
  aoJogarFora: () => void;
  children: (jogarFora: () => void) => { carta: ReactNode; resto: ReactNode };
}

/** Carta que se arrasta para o lado, como quem descarta. O botão faz o mesmo movimento. */
function CartaNaMao({ aoJogarFora, children }: PropsMao) {
  const inicio = useRef<number | null>(null);
  const espera = useRef<number | undefined>(undefined);
  const [dx, setDx] = useState(0);
  const [saida, setSaida] = useState(0);

  useEffect(() => () => clearTimeout(espera.current), []);

  const jogarFora = (lado = 1) => {
    if (saida) return;
    setSaida(lado);
    espera.current = window.setTimeout(aoJogarFora, DURACAO_SAIDA_MS);
  };

  const soltar = () => {
    if (inicio.current === null) return;
    inicio.current = null;
    if (Math.abs(dx) > DISTANCIA_PARA_JOGAR) jogarFora(Math.sign(dx));
    else setDx(0);
  };

  const { carta, resto } = children(() => jogarFora());
  const arrastando = inicio.current !== null;
  return (
    <>
      <div
        className={`na-mao ${arrastando ? 'arrastando' : ''}`}
        style={{ '--dx': saida ? `${saida * 130}vw` : `${dx}px`, '--giro': `${saida ? saida * 18 : dx / 18}deg` } as CSSProperties}
        onPointerDown={(e: PointerEvent<HTMLDivElement>) => {
          if (saida || !e.isPrimary) return;
          inicio.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => inicio.current !== null && setDx(e.clientX - inicio.current)}
        onPointerUp={soltar}
        onPointerCancel={() => {
          inicio.current = null;
          setDx(0);
        }}
      >
        {carta}
      </div>
      {resto}
    </>
  );
}
