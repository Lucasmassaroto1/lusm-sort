/**
 * Casca comum do ecossistema lusm.: brilho dos pontos no mouse e o ano do rodapé.
 * Igual em todos os projetos.
 */

/** Os pontos perto do cursor acendem (só com mouse). */
function iniciarBrilhoDosPontos(): void {
   const camada = document.querySelector<HTMLElement>(".brilho-dos-pontos");
   if (!camada || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
   let quadroPendente = 0;
   window.addEventListener(
      "pointermove",
      (evento) => {
         if (quadroPendente) return;
         quadroPendente = requestAnimationFrame(() => {
            quadroPendente = 0;
            camada.style.setProperty("--mouse-x", `${evento.clientX}px`);
            camada.style.setProperty("--mouse-y", `${evento.clientY}px`);
         });
      },
      { passive: true },
   );
}

export function iniciarCasca(): void {
   const ano = document.querySelector("#year");
   if (ano) ano.textContent = String(new Date().getFullYear());
   iniciarBrilhoDosPontos();
}
