export type Task = {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: number; //número é mais fácil de trafegar entre backend e frontend e utilizando Date.now()eu ja entrego "timestamp" de forma simples
};
