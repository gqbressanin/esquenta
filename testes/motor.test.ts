import { describe, expect, it } from 'vitest';
import { CARTAS, buscarCarta } from '../src/dados/cartas';
import { CATEGORIAS } from '../src/dados/categorias';
import { cartasDisponiveis, comprarCarta } from '../src/motor/baralho';
import { abrirBaralho, cartasNoMonte, reduzirMesa, temSegundaPergunta, type Acao } from '../src/motor/mesa';
import type { Configuracao, Mesa, Nivel } from '../src/tipos';

const config: Configuracao = { categorias: CATEGORIAS.map((c) => c.id), nivel: 4, extras: true };
const fazer = (m: Mesa, ...acoes: Acao[]) => acoes.reduce(reduzirMesa, m);

describe('biblioteca de cartas', () => {
  it('tem mais de 200 cartas com ids e textos únicos', () => {
    expect(CARTAS.length).toBeGreaterThanOrEqual(200);
    expect(new Set(CARTAS.map((c) => c.id)).size).toBe(CARTAS.length);
    expect(new Set(CARTAS.map((c) => c.texto)).size).toBe(CARTAS.length);
  });

  it('toda categoria funciona sozinha em qualquer intensidade', () => {
    for (const { id } of CATEGORIAS)
      for (const nivel of [1, 2, 3, 4] as Nivel[])
        expect(cartasDisponiveis({ categorias: [id], nivel, extras: false }).length).toBeGreaterThanOrEqual(3);
  });

  it('os textos cabem na carta e não têm marcadores soltos', () => {
    for (const c of CARTAS)
      for (const texto of [c.texto, c.continuacao ?? '']) {
        expect(texto).not.toMatch(/[{}]/);
        expect(texto.length).toBeLessThan(165);
      }
  });
});

describe('baralho', () => {
  it('respeita categoria e intensidade, e acaba sem repetir', () => {
    const c: Configuracao = { categorias: ['amor'], nivel: 2, extras: true };
    let m = abrirBaralho(c);
    const total = cartasDisponiveis(c).length;
    expect(cartasNoMonte(m)).toBe(total);
    const saiu: string[] = [];
    while (m.topo) {
      const carta = buscarCarta(m.topo.id);
      expect(carta.categoria).toBe('amor');
      expect(carta.nivel).toBeLessThanOrEqual(2);
      saiu.push(carta.id);
      m = fazer(m, { tipo: 'virar' }, { tipo: 'passar', vistas: [] });
      expect(cartasNoMonte(m)).toBe(total - saiu.length);
    }
    expect(new Set(saiu).size).toBe(total);
  });

  it('a intensidade máxima muda mesmo o baralho', () => {
    let pesadas = 0;
    for (let i = 0; i < 1000; i++) if (comprarCarta(config, { usadas: [] })!.nivel >= 3) pesadas++;
    expect(pesadas / 1000).toBeGreaterThan(0.7);
  });

  it('jogos aparecem com frequência e os leves saem até na intensidade máxima', () => {
    const saiu = Array.from({ length: 2000 }, () => comprarCarta(config, { usadas: [] })!);
    const jogos = saiu.filter((c) => c.categoria === 'jogos');
    expect(jogos.length / 2000).toBeGreaterThan(0.1);
    expect(jogos.length / 2000).toBeLessThan(0.23);
    expect(jogos.some((c) => c.nivel === 1)).toBe(true);
  });

  it('deixa para o fim as cartas de outras noites', () => {
    const c: Configuracao = { categorias: ['caos'], nivel: 1, extras: false };
    const [inedita, ...vistas] = cartasDisponiveis(c).map((x) => x.id);
    expect(abrirBaralho(c, vistas).topo!.id).toBe(inedita);
  });
});

describe('mesa', () => {
  it('puxar, ler e passar', () => {
    const m = abrirBaralho(config);
    expect(m.virada).toBe(false);
    expect(fazer(m, { tipo: 'passar', vistas: [] })).toBe(m);
    const lida = fazer(m, { tipo: 'virar' });
    expect(lida.topo).toEqual(m.topo);
    const passou = fazer(lida, { tipo: 'passar', vistas: [] });
    expect(passou.virada).toBe(false);
    expect(passou.anterior).toEqual(m.topo);
    expect(passou.topo!.id).not.toBe(m.topo!.id);
  });

  it('trocar mostra outra carta sem passar o celular', () => {
    const m = fazer(abrirBaralho(config), { tipo: 'virar' });
    const t = fazer(m, { tipo: 'trocar', vistas: [] });
    expect(t.virada).toBe(true);
    expect(t.topo!.id).not.toBe(m.topo!.id);
  });

  it('carta dupla tem segunda pergunta', () => {
    let m: Mesa = { ...abrirBaralho(config), topo: { id: 'dupla-001', surpresa: null }, virada: true };
    expect(temSegundaPergunta(m)).toBe(true);
    m = fazer(m, { tipo: 'segundaPergunta' });
    expect([m.parte, temSegundaPergunta(m)]).toEqual([2, false]);
    expect(fazer(m, { tipo: 'passar', vistas: [] }).parte).toBe(1);
  });

  it('surpresas só em carta comum, da terceira em diante, espaçadas e desligáveis', () => {
    let total = 0;
    for (let n = 0; n < 20; n++) {
      let m = abrirBaralho(config);
      let ultima = -99;
      for (let i = 1; m.topo; i++) {
        if (m.topo.surpresa) {
          total++;
          expect(i).toBeGreaterThanOrEqual(3);
          expect(i - ultima).toBeGreaterThan(4);
          expect(buscarCarta(m.topo.id).especial).toBeFalsy();
          expect(buscarCarta(m.topo.id).categoria).not.toBe('jogos');
          ultima = i;
        }
        m = fazer(m, { tipo: 'virar' }, { tipo: 'passar', vistas: [] });
      }
    }
    expect(total).toBeGreaterThan(0);
    let m = abrirBaralho({ ...config, extras: false });
    while (m.topo) {
      expect(m.topo.surpresa).toBeNull();
      m = fazer(m, { tipo: 'virar' }, { tipo: 'passar', vistas: [] });
    }
  });
});
