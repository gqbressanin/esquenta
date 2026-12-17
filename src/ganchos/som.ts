import { useSyncExternalStore } from 'react';
import { armazenamento } from '../persistencia/armazenamento';

/** Efeitos sintetizados no navegador: nenhum arquivo de áudio para baixar. */
let ligado = armazenamento.som.ler();
let contexto: AudioContext | null = null;
const ouvintes = new Set<() => void>();

function audio(): AudioContext | null {
  if (!ligado || typeof AudioContext === 'undefined') return null;
  contexto ??= new AudioContext();
  if (contexto.state !== 'running') void contexto.resume().catch(() => {});
  return contexto;
}

function sopro(duracao: number, frequencia: number, volume: number) {
  const ctx = audio();
  if (!ctx) return;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * duracao, ctx.sampleRate);
  const dados = buffer.getChannelData(0);
  for (let i = 0; i < dados.length; i++) dados[i] = (Math.random() * 2 - 1) * (1 - i / dados.length) ** 2;
  const fonte = ctx.createBufferSource();
  const filtro = ctx.createBiquadFilter();
  const ganho = ctx.createGain();
  filtro.type = 'bandpass';
  filtro.frequency.value = frequencia;
  ganho.gain.value = volume;
  fonte.buffer = buffer;
  fonte.connect(filtro).connect(ganho).connect(ctx.destination);
  fonte.start();
}

const vibrar = (padrao: number) => {
  // O Chrome recusa vibração antes do primeiro toque na página.
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(padrao);
};

export const som = {
  virar() {
    sopro(0.22, 1800, 0.5);
    vibrar(12);
  },
  alternar() {
    ligado = !ligado;
    armazenamento.som.gravar(ligado);
    ouvintes.forEach((f) => f());
    if (ligado) som.virar();
  },
};

export const useSomLigado = () =>
  useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => ligado,
  );
