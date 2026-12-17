import { useMemo } from 'react';
import { Botao, Chave } from '../componentes/basicos';
import { Cabecalho } from '../componentes/Cabecalho';
import { coresDa } from '../componentes/Carta';
import { IconeCategoria } from '../componentes/Icones';
import { CATEGORIAS } from '../dados/categorias';
import { NIVEIS } from '../dados/niveis';
import { som, useSomLigado } from '../ganchos/som';
import { irPara } from '../ganchos/useRota';
import { cartasDisponiveis } from '../motor/baralho';
import type { CategoriaId, Configuracao } from '../tipos';

interface Props {
  config: Configuracao;
  aoMudar: (c: Configuracao) => void;
  aoComecar: () => void;
}

export function Baralho({ config, aoMudar, aoComecar }: Props) {
  const somLigado = useSomLigado();
  const total = useMemo(() => cartasDisponiveis(config).length, [config]);
  const todas = config.categorias.length === CATEGORIAS.length;

  const alternar = (id: CategoriaId) =>
    aoMudar({
      ...config,
      categorias: config.categorias.includes(id)
        ? config.categorias.filter((c) => c !== id)
        : [...config.categorias, id],
    });

  return (
    <main className="tela baralho" data-nivel={config.nivel}>
      <Cabecalho aoVoltar={() => irPara('inicio')} />

      <fieldset>
        <legend className="titulo">Até onde vai?</legend>
        <div className="niveis">
          {NIVEIS.map((n) => (
            <label key={n.id}>
              <input
                type="radio"
                name="nivel"
                checked={config.nivel === n.id}
                onChange={() => aoMudar({ ...config, nivel: n.id })}
              />
              <strong style={{ fontStretch: `${n.largura}%`, fontWeight: n.peso }}>{n.nome}</strong>
              <span>{n.resumo}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="titulo titulo-menor">Que cartas entram?</legend>
        <div className="categorias">
          {CATEGORIAS.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={config.categorias.includes(c.id)}
              className={`categoria frente-${c.id}`}
              style={coresDa(c.id)}
              onClick={() => alternar(c.id)}
            >
              <IconeCategoria id={c.id} />
              <strong>{c.nome}</strong>
              <small>{c.resumo}</small>
            </button>
          ))}
        </div>
        <Botao
          variante="texto"
          onClick={() => aoMudar({ ...config, categorias: todas ? [] : CATEGORIAS.map((c) => c.id) })}
        >
          {todas ? 'Tirar todas' : 'Colocar todas'}
        </Botao>
      </fieldset>

      <fieldset>
        <legend className="titulo titulo-menor">Mais alguma coisa?</legend>
        <Chave
          rotulo="Cartas especiais e surpresas"
          detalhe="Duplas, desafios, vingança e voto às cegas"
          ligada={config.extras}
          aoMudar={() => aoMudar({ ...config, extras: !config.extras })}
        />
        <Chave rotulo="Som ao virar a carta" ligada={somLigado} aoMudar={som.alternar} />
      </fieldset>

      <div className="acoes fixas">
        <Botao disabled={!config.categorias.length} onClick={aoComecar}>
          {config.categorias.length ? `Começar com ${total} cartas` : 'Escolha uma categoria'}
        </Botao>
      </div>
    </main>
  );
}
