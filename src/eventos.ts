/**
 * Avisos entre as partes da página. Quem dispara não sabe quem ouve:
 * a roleta avisa "sorteio feito" e o LUSM reage, sem um mexer no HTML do outro.
 */

export interface EventosDoSorte {
   "sorteio-iniciado": { participantes: number };
   "sorteio-feito": { nome: string; participantes: number };
   "nomes-adicionados": { quantidade: number; repetidos: number; total: number };
   "nome-removido": { nome: string };
   "lista-limpa": Record<string, never>;
   "nomes-embaralhados": Record<string, never>;
   "gravacao-alternada": { ligada: boolean };
   "acao-recusada": { motivo: string };
   "digitando": Record<string, never>;
}

export type NomeDoEvento = keyof EventosDoSorte;

const prefixo = "lusm:";

export function avisar<Nome extends NomeDoEvento>(nome: Nome, detalhe: EventosDoSorte[Nome]): void {
   document.dispatchEvent(new CustomEvent(prefixo + nome, { detail: detalhe }));
}

export function ouvir<Nome extends NomeDoEvento>(nome: Nome, aoAcontecer: (detalhe: EventosDoSorte[Nome]) => void): () => void {
   const ouvinte = (evento: Event): void => aoAcontecer((evento as CustomEvent<EventosDoSorte[Nome]>).detail);
   document.addEventListener(prefixo + nome, ouvinte);
   return () => document.removeEventListener(prefixo + nome, ouvinte);
}
