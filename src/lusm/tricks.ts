/** Animações do LUSM (valores do atributo data-animacao) e quanto cada uma dura. */
export const duracaoDasAnimacoes = {
   acenar: 1400,
   apontar: 1200,
   pular: 700,
   balancar: 1200,
   comemorar: 1600,
   girar: 900,
   mortal: 1100,
   pirueta: 1200,
   crescer: 1300,
   dancar: 2400,
   passear: 6000,
   tontura: 2400,
   chegar: 900,
   cair: 1100,
   procurar: 2400,
   cocar: 1600,
} as const;

export type NomeDaAnimacao = keyof typeof duracaoDasAnimacoes;

/** Truques sorteados quando a pessoa clica várias vezes seguidas. */
export const truques: NomeDaAnimacao[] = ["mortal", "pirueta", "crescer", "dancar", "passear", "girar", "pular", "balancar"];

/** Sorteia um truque diferente do anterior. */
export function sortearTruque(anterior: NomeDaAnimacao | null, aleatorio: () => number = Math.random): NomeDaAnimacao {
   const opcoes = truques.filter((truque) => truque !== anterior);
   return opcoes[Math.floor(aleatorio() * opcoes.length)];
}
