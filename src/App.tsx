import { useEffect, useReducer, useState } from 'react';
import { irPara, useRota, type Rota } from './ganchos/useRota';
import { abrirBaralho, reduzirMesa, type Acao } from './motor/mesa';
import { armazenamento } from './persistencia/armazenamento';
import { Baralho } from './telas/Baralho';
import { Inicio } from './telas/Inicio';
import { Mesa } from './telas/Mesa';
import { PortaDeEntrada } from './telas/PortaDeEntrada';
import type { Configuracao, Mesa as EstadoMesa } from './tipos';

type AcaoApp = Acao | { tipo: 'abrir'; mesa: EstadoMesa };

const redutor = (estado: EstadoMesa | null, acao: AcaoApp): EstadoMesa | null =>
  acao.tipo === 'abrir' ? acao.mesa : estado && reduzirMesa(estado, acao);

export function App() {
  const [entrou, setEntrou] = useState(armazenamento.entrada.ler);
  const [config, setConfig] = useState(armazenamento.config.ler);
  const [mesa, despachar] = useReducer(redutor, null, armazenamento.mesa.ler);
  const rota = useRota();

  useEffect(() => armazenamento.config.gravar(config), [config]);
  useEffect(() => armazenamento.mesa.gravar(mesa), [mesa]);

  // Só conta como vista a carta que foi de fato virada.
  const cartaLida = mesa?.virada && mesa.topo ? mesa.topo.id : null;
  useEffect(() => {
    if (cartaLida) armazenamento.vistas.adicionar(cartaLida);
  }, [cartaLida]);

  // Link antigo ou botão voltar para uma mesa que não existe: começa do início.
  const destino: Rota = rota === 'jogo' && !mesa ? 'inicio' : rota;
  useEffect(() => {
    if (destino !== rota) irPara(destino, { substituir: true });
  }, [destino, rota]);
  useEffect(() => {
    scrollTo(0, 0);
  }, [destino]);

  const embaralhar = (c: Configuracao) =>
    despachar({ tipo: 'abrir', mesa: abrirBaralho(c, armazenamento.vistas.ler()) });

  if (!entrou)
    return (
      <PortaDeEntrada
        idadeConfirmada={armazenamento.maiorDeIdade.ler()}
        aoEntrar={() => {
          armazenamento.maiorDeIdade.gravar(true);
          armazenamento.entrada.gravar();
          setEntrou(true);
        }}
      />
    );

  switch (destino) {
    case 'baralho':
      return (
        <Baralho
          config={config}
          aoMudar={setConfig}
          aoComecar={() => {
            embaralhar(config);
            irPara('jogo', { substituir: true });
          }}
        />
      );
    case 'jogo':
      return <Mesa mesa={mesa!} agir={despachar} aoEmbaralhar={() => embaralhar(mesa!.config)} />;
    default:
      return <Inicio baralhoAberto={mesa?.topo != null} />;
  }
}
