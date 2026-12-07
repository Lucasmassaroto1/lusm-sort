import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/cabecalho.css";
import "./styles/rodape.css";
import "./styles/componentes.css";
import "./styles/pagina-404.css";
import { iniciarCasca } from "./casca";
import { projetos } from "./projetos";
import { Lusm } from "./lusm/lusm";
import { falas } from "./lusm/lines";

iniciarCasca();

// O caminho entra sempre como texto, nunca como HTML.
const caminho = decodeURIComponent(location.pathname) || "/";
for (const id of ["caminhoDigitado", "caminhoNoErro"]) {
   const elemento = document.getElementById(id);
   if (elemento) elemento.textContent = caminho;
}

const atalhos = document.getElementById("atalhos");
if (atalhos) {
   for (const projeto of projetos) {
      const atalho = document.createElement("a");
      atalho.className = "atalho";
      atalho.href = projeto.endereco;
      atalho.style.setProperty("--cor-do-atalho", projeto.cor);
      const nome = document.createElement("span");
      nome.className = "atalho-nome";
      nome.textContent = projeto.endereco.replace("https://", "");
      const descricao = document.createElement("span");
      descricao.className = "atalho-descricao";
      descricao.textContent = projeto.descricao;
      atalho.append(nome, descricao);
      atalhos.append(atalho);
   }
}

// LUSM perdido: cai do alto, olha em volta, coça a cabeça e explica.
const alvo = document.getElementById("lusm");
if (alvo) {
   const lusm = new Lusm(alvo, {
      dicas: [
         "Essa página não existe. O botão de voltar te leva para a roleta.",
         "Confere se o endereço foi digitado certinho.",
         "Enquanto isso, que tal conhecer os outros projetos aqui embaixo?",
      ],
      falaAoAcordar: falas.acordou,
      falaTonto: falas.tonto,
      semChegada: true,
   });
   lusm.definirRostoBase("perdido");
   const sequencia = async (): Promise<void> => {
      lusm.aparecer();
      await lusm.animar("cair");
      lusm.mostrarRosto("perdido");
      await lusm.animar("procurar");
      await lusm.animar("cocar");
      lusm.falar(`Hmm… procurei por "${caminho}" e não achei nada. Volta para o início que lá tem roleta!`, { rosto: "perdido" });
   };
   if (document.readyState === "complete") void sequencia();
   else window.addEventListener("load", () => void sequencia(), { once: true });
}
