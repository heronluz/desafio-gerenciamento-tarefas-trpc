//criei para formatar data, assim evita duplicação no componente da lista.

export function formatDate(timestamp: number) {
  return new Date(timestamp).toLocaleString("pt-BR");
}
