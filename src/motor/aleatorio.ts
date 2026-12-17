export function sortear<T>(lista: readonly T[]): T {
  return lista[Math.floor(Math.random() * lista.length)]!;
}

export function sortearComPeso<T>(lista: readonly T[], peso: (x: T) => number): T {
  const pesos = lista.map(peso);
  let alvo = Math.random() * pesos.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lista.length; i++) {
    alvo -= pesos[i]!;
    if (alvo < 0) return lista[i]!;
  }
  return lista[lista.length - 1]!;
}
