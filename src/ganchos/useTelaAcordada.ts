import { useEffect } from 'react';

/** Impede que a tela apague enquanto o grupo discute a carta. */
export function useTelaAcordada() {
  useEffect(() => {
    let trava: WakeLockSentinel | null = null;
    let ativo = true;
    const pedir = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const nova = await navigator.wakeLock?.request('screen');
        if (ativo) trava = nova ?? null;
        else void nova?.release();
      } catch {
        // Bateria fraca ou navegador sem suporte.
      }
    };
    void pedir();
    document.addEventListener('visibilitychange', pedir);
    return () => {
      ativo = false;
      document.removeEventListener('visibilitychange', pedir);
      void trava?.release();
    };
  }, []);
}
