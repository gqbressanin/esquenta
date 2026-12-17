import { useLayoutEffect, useRef } from 'react';

function aoRedimensionar(el: HTMLElement, ajustar: () => void) {
  ajustar();
  // Se a fonte chegar depois da medição, a largura muda: mede de novo.
  document.fonts?.addEventListener('loadingdone', ajustar);
  const obs = new ResizeObserver(ajustar);
  obs.observe(el);
  return () => {
    document.fonts?.removeEventListener('loadingdone', ajustar);
    obs.disconnect();
  };
}

/** Maior corpo de letra em que o texto cabe na caixa. Aplicar no contêiner; o texto é o 1º filho. */
export function useTextoNaCaixa<T extends HTMLElement>(texto: string, maximo: number, minimo = 15) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const caixa = ref.current;
    const alvo = caixa?.firstElementChild as HTMLElement | null;
    if (!caixa || !alvo) return;
    return aoRedimensionar(caixa, () => {
      let min = minimo;
      let max = maximo;
      const cabe = (corpo: number) => {
        alvo.style.fontSize = `${corpo}px`;
        return alvo.scrollHeight <= caixa.clientHeight && alvo.scrollWidth <= caixa.clientWidth;
      };
      while (max - min > 0.5) {
        const meio = (min + max) / 2;
        if (cabe(meio)) min = meio;
        else max = meio;
      }
      alvo.style.fontSize = `${min}px`;
    });
  }, [texto, maximo, minimo]);
  return ref;
}
