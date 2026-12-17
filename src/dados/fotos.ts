import bar from '../fotos/bar.webp';
import copo from '../fotos/copo.webp';
import dupla from '../fotos/dupla.webp';
import estrada from '../fotos/estrada.webp';
import festa from '../fotos/festa.webp';
import jardim from '../fotos/jardim.webp';
import neon from '../fotos/neon.webp';
import piscina from '../fotos/piscina.webp';
import sofa from '../fotos/sofa.webp';
import televisao from '../fotos/televisao.webp';

export interface Foto {
  src: string;
  /** Ponto horizontal que fica à vista quando a tela corta as laterais, de 0 a 100. */
  foco?: number;
  /** Foto larga: em vez de aproximar, a imagem desliza de um lado para o outro. */
  larga?: boolean;
}

export const FOTOS: Foto[] = [
  { src: sofa, larga: true },
  { src: neon, foco: 46 },
  { src: piscina, foco: 78 },
  { src: festa, larga: true },
  { src: copo, foco: 62 },
  { src: bar, foco: 38 },
  { src: jardim, foco: 30 },
  { src: estrada, larga: true },
  { src: televisao, foco: 100 },
  { src: dupla, foco: 50 },
];
