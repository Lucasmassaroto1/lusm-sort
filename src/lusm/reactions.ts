/** Reações do LUSM ao que acontece no Sorte (chegam como eventos, ver eventos.ts). */
import { ouvir } from "../eventos";
import { falas } from "./lines";
import { Lusm } from "./lusm";

const sortear = <T>(lista: readonly T[]): T => lista[Math.floor(Math.random() * lista.length)];

export function iniciarLusmDoSorte(alvo: HTMLElement): Lusm {
   const lusm = new Lusm(alvo, {
      dicas: falas.dicas,
      falaDeChegada: falas.chegada,
      falaAoAcordar: falas.acordou,
      falaTonto: falas.tonto,
   });

   let suspense = 0;

   ouvir("sorteio-iniciado", () => {
      lusm.definirRostoBase("sorte");
      lusm.falar(sortear(falas.suspense), { rosto: "suspense", duracao: 2600 });
      void lusm.animar("balancar");
      // Mais suspense no meio do giro.
      clearTimeout(suspense);
      suspense = window.setTimeout(() => lusm.falar(sortear(falas.suspense), { rosto: "suspense", duracao: 2400 }), 3000);
   });

   ouvir("sorteio-feito", ({ nome }) => {
      clearTimeout(suspense);
      lusm.definirRostoBase("normal");
      lusm.falar(sortear(falas.vencedor(nome)), { rosto: "vencedor" });
      void lusm.animar("comemorar");
   });

   ouvir("nomes-adicionados", ({ quantidade, repetidos, total }) => {
      if (repetidos) {
         lusm.falar(falas.repetido, { rosto: "surpreso" });
         return;
      }
      const acabouDeLiberar = total >= 2 && total - quantidade < 2;
      let fala = falas.anotado;
      if (acabouDeLiberar) fala = falas.prontoParaGirar;
      else if (quantidade > 1) fala = falas.nomesAdicionados(quantidade);
      else if (total === 1) fala = falas.primeiroNome;
      lusm.falar(fala, { rosto: "feliz" });
      if (acabouDeLiberar) void lusm.animar("pular");
   });

   ouvir("lista-limpa", () => {
      lusm.falar(falas.listaLimpa, { rosto: "feliz" });
      void lusm.animar("girar");
   });

   ouvir("nomes-embaralhados", () => {
      lusm.falar(falas.embaralhado, { rosto: "feliz" });
      void lusm.animar("pirueta");
   });

   ouvir("gravacao-alternada", ({ ligada }) => {
      lusm.falar(ligada ? falas.gravacaoLigada : falas.gravacaoDesligada, { rosto: ligada ? "surpreso" : "normal" });
   });

   ouvir("acao-recusada", ({ motivo }) => {
      lusm.falar(motivo || falas.recusa, { rosto: "confuso" });
   });

   let digitando = 0;
   ouvir("digitando", () => {
      lusm.definirRostoBase("pensando");
      clearTimeout(digitando);
      digitando = window.setTimeout(() => lusm.definirRostoBase("normal"), 1200);
   });


   return lusm;
}
