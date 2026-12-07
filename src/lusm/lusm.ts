/**
 * Controlador comum do LUSM: rosto, animação, fala, sono, cliques e posição.
 * Não lê nem clica no HTML de outras partes; as reações chegam por eventos (reactions.ts).
 */
import "./lusm.css";
import { desenhoDoRobo } from "./robot";
import { rostos, type NomeDoRosto } from "./faces";
import { duracaoDasAnimacoes, sortearTruque, type NomeDaAnimacao } from "./tricks";

const tempoPorLetra = 24;
const intervaloDosCliques = 600;
const cliquesParaFicarTonto = 8;
const tempoParaDormir = 40_000;

export interface OpcoesDoLusm {
   /** Dicas sorteadas no clique simples. */
   dicas: string[];
   falaDeChegada?: string;
   falaAoAcordar?: string;
   falaTonto?: string;
   /** Sem chegada pelo canto (ex.: 404, onde ele cai do alto). */
   semChegada?: boolean;
}

export interface OpcoesDaFala {
   rosto?: NomeDoRosto;
   /** Tempo de leitura em ms (o padrão é 2,8 s + 45 ms por letra). */
   duracao?: number;
}

const temMouse = (): boolean => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export class Lusm {
   private raiz: HTMLElement;
   private robo: HTMLButtonElement;
   private balao: HTMLElement;
   private textoDoBalao: HTMLElement;
   private olhos: SVGGElement;
   private olhoEsquerdo: SVGTextElement;
   private olhoDireito: SVGTextElement;
   private boca: SVGTextElement;
   private tela: SVGTextElement;

   private rostoAtual: NomeDoRosto = "normal";
   private rostoBase: NomeDoRosto = "normal";
   private animacaoAtual: NomeDaAnimacao | null = null;
   private fimDaAnimacao = 0;
   private ultimoTruque: NomeDaAnimacao | null = null;
   private falaPendente: { texto: string; opcoes: OpcoesDaFala } | null = null;

   private textoFalado = "";
   private temporizadorDaDigitacao = 0;
   private temporizadorDoBalao = 0;

   private cliquesSeguidos = 0;
   private ultimoClique = 0;
   private temporizadorDaDica = 0;

   private dormindo = false;
   private temporizadorDoSono = 0;
   private temporizadorDaRolagem = 0;

   constructor(
      alvo: HTMLElement,
      private opcoes: OpcoesDoLusm,
   ) {
      alvo.innerHTML = `
         <div class="lusm" data-rosto="normal">
            <div class="lusm-balao" role="status" aria-live="polite" hidden>
               <span class="lusm-balao-nome">LUSM</span>
               <p class="lusm-balao-texto"></p>
               <button class="lusm-balao-fechar" type="button" aria-label="Fechar a fala do LUSM">×</button>
            </div>
            <button class="lusm-robo" type="button" aria-label="LUSM, o mascote. Clique para uma dica.">${desenhoDoRobo}</button>
         </div>`;
      this.raiz = alvo.querySelector(".lusm")!;
      this.robo = alvo.querySelector(".lusm-robo")!;
      this.balao = alvo.querySelector(".lusm-balao")!;
      this.textoDoBalao = alvo.querySelector(".lusm-balao-texto")!;
      this.olhos = alvo.querySelector(".robo-olhos")!;
      this.olhoEsquerdo = alvo.querySelector(".robo-olho-esquerdo")!;
      this.olhoDireito = alvo.querySelector(".robo-olho-direito")!;
      this.boca = alvo.querySelector(".robo-boca")!;
      this.tela = alvo.querySelector(".robo-tela-texto")!;

      alvo.querySelector(".lusm-balao-fechar")!.addEventListener("click", () => this.calar());
      this.robo.addEventListener("click", () => this.aoClicar());
      this.iniciarOlhosSeguindoOMouse();
      this.iniciarSono();
      this.iniciarPosicaoSobreORodape();
      this.iniciarEsconderAoRolar();

      if (!opcoes.semChegada) {
         const chegar = (): void => {
            window.setTimeout(() => void this.chegar(), 500);
         };
         if (document.readyState === "complete") chegar();
         else window.addEventListener("load", chegar, { once: true });
      }
   }

   // ---------- rosto ----------

   mostrarRosto(nome: NomeDoRosto): void {
      const rosto = rostos[nome];
      this.rostoAtual = nome;
      this.raiz.dataset.rosto = nome;
      this.olhoEsquerdo.textContent = rosto.olhos[0];
      this.olhoDireito.textContent = rosto.olhos[1];
      this.boca.textContent = rosto.boca;
      this.tela.textContent = rosto.tela;
   }

   /** Rosto que fica quando nada está acontecendo. */
   definirRostoBase(nome: NomeDoRosto): void {
      this.rostoBase = nome;
      if (!this.textoFalado && !this.animacaoAtual && !this.dormindo) this.mostrarRosto(nome);
   }

   // ---------- animação ----------

   get emTruque(): boolean {
      return this.animacaoAtual !== null && performance.now() < this.fimDaAnimacao;
   }

   animar(nome: NomeDaAnimacao): Promise<void> {
      const duracao = duracaoDasAnimacoes[nome];
      if (nome === "passear") {
         const distancia = Math.max(0, window.innerWidth - this.robo.getBoundingClientRect().width - 40);
         this.raiz.style.setProperty("--distancia-do-passeio", `${-distancia}px`);
         this.calar();
      }
      if (nome === "dancar") this.mostrarRosto("dancando");
      if (nome === "tontura") this.mostrarRosto("tonto");
      this.raiz.dataset.animacao = "";
      void this.raiz.offsetWidth; // reinicia a animação se for a mesma
      this.raiz.dataset.animacao = nome;
      this.animacaoAtual = nome;
      this.fimDaAnimacao = performance.now() + duracao;
      return new Promise((resolver) => {
         window.setTimeout(() => {
            if (this.animacaoAtual !== nome) return resolver();
            this.animacaoAtual = null;
            delete this.raiz.dataset.animacao;
            if (nome === "dancar" || nome === "tontura") this.mostrarRosto(this.rostoBase);
            const pendente = this.falaPendente;
            this.falaPendente = null;
            if (pendente) this.falar(pendente.texto, pendente.opcoes);
            resolver();
         }, duracao);
      });
   }

   // ---------- fala ----------

   /** Fala num balão com efeito de digitação. Durante um truque, a fala espera ele terminar. */
   falar(texto: string, opcoes: OpcoesDaFala = {}): void {
      if (this.dormindo) this.acordar(false);
      if (this.emTruque) {
         this.falaPendente = { texto, opcoes };
         return;
      }
      if (opcoes.rosto) this.mostrarRosto(opcoes.rosto);
      if (texto === this.textoFalado && !this.balao.hidden) return; // a mesma fala não recomeça

      this.textoFalado = texto;
      clearInterval(this.temporizadorDaDigitacao);
      clearTimeout(this.temporizadorDoBalao);
      this.balao.hidden = false;
      this.raiz.classList.add("falando");
      this.textoDoBalao.textContent = "";

      const letras = Array.from(texto);
      const bocaDoRosto = rostos[this.rostoAtual].boca;
      let posicao = 0;
      this.temporizadorDaDigitacao = window.setInterval(() => {
         posicao++;
         this.textoDoBalao.textContent = letras.slice(0, posicao).join("");
         this.boca.textContent = posicao % 4 < 2 ? "o" : bocaDoRosto; // boca mexendo enquanto digita
         if (posicao >= letras.length) {
            clearInterval(this.temporizadorDaDigitacao);
            this.boca.textContent = bocaDoRosto;
            this.raiz.classList.remove("falando");
            const leitura = opcoes.duracao ?? 2800 + 45 * letras.length;
            this.temporizadorDoBalao = window.setTimeout(() => this.calar(), leitura);
         }
      }, tempoPorLetra);
   }

   calar(): void {
      clearInterval(this.temporizadorDaDigitacao);
      clearTimeout(this.temporizadorDoBalao);
      this.balao.hidden = true;
      this.textoFalado = "";
      this.raiz.classList.remove("falando");
      if (!this.animacaoAtual && !this.dormindo) this.mostrarRosto(this.rostoBase);
   }

   // ---------- chegada ----------

   private async chegar(): Promise<void> {
      this.raiz.classList.add("visivel");
      await this.animar("chegar");
      this.mostrarRosto("feliz");
      const animacao = this.animar("acenar");
      // No celular ele só acena, sem balão.
      if (temMouse() && this.opcoes.falaDeChegada) {
         window.setTimeout(() => this.falar(this.opcoes.falaDeChegada!, { rosto: "feliz" }), duracaoDasAnimacoes.acenar);
      }
      await animacao;
      if (!this.textoFalado) this.mostrarRosto(this.rostoBase);
   }

   /** Mostra o robô sem a chegada pelo canto (usado na 404). */
   aparecer(): void {
      this.raiz.classList.add("visivel");
   }

   // ---------- cliques ----------

   private aoClicar(): void {
      this.reiniciarSono();
      const agora = performance.now();
      const seguido = agora - this.ultimoClique < intervaloDosCliques;
      this.ultimoClique = agora;
      this.cliquesSeguidos = seguido ? this.cliquesSeguidos + 1 : 1;
      clearTimeout(this.temporizadorDaDica);

      if (this.cliquesSeguidos >= cliquesParaFicarTonto) {
         this.cliquesSeguidos = 0;
         this.calar();
         this.animacaoAtual = null; // interrompe qualquer truque
         void this.animar("tontura").then(() => this.falar(this.opcoes.falaTonto ?? "Tô tonto…", { rosto: "tonto" }));
         return;
      }
      if (seguido) {
         if (this.emTruque && this.animacaoAtual === "tontura") return;
         this.calar();
         const truque = sortearTruque(this.ultimoTruque);
         this.ultimoTruque = truque;
         void this.animar(truque);
         return;
      }
      // Um clique: espera para ver se vem outro antes de dar a dica.
      this.temporizadorDaDica = window.setTimeout(() => {
         if (this.emTruque) return;
         const dicas = this.opcoes.dicas;
         const dica = dicas[Math.floor(Math.random() * dicas.length)];
         this.falar(dica, { rosto: "feliz" });
         void this.animar("apontar");
      }, intervaloDosCliques);
   }

   // ---------- olhos ----------

   private iniciarOlhosSeguindoOMouse(): void {
      let quadro = 0;
      window.addEventListener(
         "pointermove",
         (evento) => {
            if (quadro) return;
            quadro = requestAnimationFrame(() => {
               quadro = 0;
               const caixa = this.robo.getBoundingClientRect();
               const dx = evento.clientX - (caixa.left + caixa.width / 2);
               const dy = evento.clientY - (caixa.top + caixa.height * 0.35);
               const distancia = Math.hypot(dx, dy) || 1;
               const forca = Math.min(1, distancia / 300);
               this.olhos.style.transform = `translate(${((dx / distancia) * 5 * forca).toFixed(2)}px, ${((dy / distancia) * 3.5 * forca).toFixed(2)}px)`;
            });
         },
         { passive: true },
      );
   }

   // ---------- sono ----------

   private iniciarSono(): void {
      const mexeu = (): void => this.reiniciarSono();
      for (const tipo of ["pointermove", "pointerdown", "keydown", "scroll", "touchstart"]) {
         window.addEventListener(tipo, mexeu, { passive: true });
      }
      this.reiniciarSono();
   }

   private reiniciarSono(): void {
      if (this.dormindo) this.acordar(true);
      clearTimeout(this.temporizadorDoSono);
      this.temporizadorDoSono = window.setTimeout(() => this.dormir(), tempoParaDormir);
   }

   private dormir(): void {
      if (this.emTruque || this.textoFalado) {
         this.reiniciarSono();
         return;
      }
      this.dormindo = true;
      this.raiz.classList.add("dormindo");
      this.mostrarRosto("dormindo");
   }

   private acordar(comentar: boolean): void {
      this.dormindo = false;
      this.raiz.classList.remove("dormindo");
      this.mostrarRosto("surpreso");
      void this.animar("pular");
      if (comentar && temMouse() && this.opcoes.falaAoAcordar) {
         this.falar(this.opcoes.falaAoAcordar, { rosto: "surpreso" });
      } else {
         window.setTimeout(() => {
            if (!this.textoFalado && !this.dormindo) this.mostrarRosto(this.rostoBase);
         }, 900);
      }
   }

   // ---------- posição ----------

   /** Quando o rodapé aparece, o LUSM sobe e fica em cima dele. */
   private iniciarPosicaoSobreORodape(): void {
      const rodape = document.querySelector("footer");
      if (!rodape) return;
      let quadro = 0;
      const atualizar = (): void => {
         quadro = 0;
         const visivel = Math.max(0, window.innerHeight - rodape.getBoundingClientRect().top);
         this.raiz.style.setProperty("--deslocamento-do-rodape", `${Math.round(visivel)}px`);
      };
      const agendar = (): void => {
         if (!quadro) quadro = requestAnimationFrame(atualizar);
      };
      window.addEventListener("scroll", agendar, { passive: true });
      window.addEventListener("resize", agendar);
      new ResizeObserver(agendar).observe(document.body);
      atualizar();
   }

   /** Sem mouse: se esconde enquanto a pessoa rola e volta 1,2 s depois de parar. */
   private iniciarEsconderAoRolar(): void {
      window.addEventListener(
         "scroll",
         () => {
            if (temMouse()) return;
            this.raiz.classList.add("escondido");
            clearTimeout(this.temporizadorDaRolagem);
            this.temporizadorDaRolagem = window.setTimeout(() => this.raiz.classList.remove("escondido"), 1200);
         },
         { passive: true },
      );
   }
}
