import { useSyncExternalStore } from 'react';

interface ConviteInstalar extends Event {
  prompt: () => Promise<unknown>;
}

// O convite do navegador pode chegar antes de a tela montar, por isso fica guardado aqui.
let convite: ConviteInstalar | null = null;
const ouvintes = new Set<() => void>();
const definir = (c: ConviteInstalar | null) => {
  convite = c;
  ouvintes.forEach((f) => f());
};

addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  definir(e as ConviteInstalar);
});

async function instalar() {
  const atual = convite;
  definir(null);
  await atual?.prompt();
}

/** Função que abre a instalação do PWA, ou null quando o navegador não oferece. */
export function useInstalar() {
  const disponivel = useSyncExternalStore(
    (f) => {
      ouvintes.add(f);
      return () => ouvintes.delete(f);
    },
    () => convite !== null,
  );
  return disponivel ? instalar : null;
}
