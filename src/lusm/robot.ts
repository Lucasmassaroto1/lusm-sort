/** Desenho do LUSM (igual em todos os projetos do ecossistema). */
export const desenhoDoRobo = `
<svg class="robo" viewBox="0 0 200 212" aria-hidden="true">
   <defs>
      <linearGradient id="gradiente-corpo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#303b70"/><stop offset="1" stop-color="#1c2143"/></linearGradient>
      <linearGradient id="gradiente-logo" x1="0" x2="1"><stop offset="0" stop-color="#8b5cf6"/><stop offset="1" stop-color="#5fd4f0"/></linearGradient>
      <pattern id="linhas-da-tela" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#0b2a22" opacity=".55"/></pattern>
      <filter id="filtro-brilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6" result="desfoque"/><feMerge><feMergeNode in="desfoque"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="filtro-brilho-da-antena" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
   </defs>
   <ellipse class="robo-sombra" cx="100" cy="204" rx="40" ry="5" fill="#000" opacity=".35"/>
   <g class="robo-flutuando"><g class="robo-corpo">
      <g class="robo-braco-esquerdo"><path d="M34 98 L22 136" stroke="#323d75" stroke-width="8" stroke-linecap="round"/><circle cx="20" cy="140" r="11" fill="#2c3667" stroke="#3a4685" stroke-width="2.5"/></g>
      <g class="robo-braco-direito"><path d="M166 98 L178 136" stroke="#323d75" stroke-width="8" stroke-linecap="round"/><circle cx="180" cy="140" r="11" fill="#2c3667" stroke="#3a4685" stroke-width="2.5"/></g>
      <path d="M100 42 V20" stroke="#3a4685" stroke-width="5" stroke-linecap="round"/>
      <circle class="robo-antena" cx="100" cy="16" r="12" fill="#7ef0d8" filter="url(#filtro-brilho-da-antena)" opacity=".7"/>
      <circle class="robo-antena" cx="100" cy="16" r="8" fill="#8ef5df"/>
      <rect x="88" y="152" width="24" height="12" fill="#232a52"/>
      <rect x="68" y="182" width="20" height="24" rx="6" fill="#1e2447" stroke="#3a4685" stroke-width="2.5"/>
      <rect x="112" y="182" width="20" height="24" rx="6" fill="#1e2447" stroke="#3a4685" stroke-width="2.5"/>
      <rect x="58" y="162" width="84" height="12" rx="6" fill="#232a52" stroke="#3a4685" stroke-width="2.5"/>
      <rect x="28" y="44" width="144" height="116" rx="24" fill="#161a36"/>
      <rect x="28" y="40" width="144" height="114" rx="24" fill="url(#gradiente-corpo)" stroke="#3a4685" stroke-width="3"/>
      <rect x="42" y="54" width="116" height="62" rx="13" fill="#03140f"/>
      <rect x="42" y="54" width="116" height="62" rx="13" fill="url(#linhas-da-tela)"/>
      <g class="robo-olhos"><g class="robo-piscada">
         <text class="robo-rosto robo-olho-esquerdo" x="76" y="75" font-size="21">^</text>
         <text class="robo-rosto robo-olho-direito" x="124" y="75" font-size="21">^</text>
      </g></g>
      <text class="robo-rosto robo-boca" x="100" y="96" font-size="17">‿</text>
      <text class="robo-tela-texto" x="50" y="110">LUSM_</text>
      <path d="M44 146 V126 L52 132 L60 126 V146 H55 V136 L52 139 L49 136 V146 Z" fill="url(#gradiente-logo)"/>
      <circle cx="156" cy="136" r="4" fill="#2a9d8f"/>
      <g class="robo-sono" font-family="JetBrains Mono,monospace" font-weight="800" fill="#e3bd57">
         <text x="150" y="40" font-size="12">z</text>
         <text x="156" y="32" font-size="14">z</text>
         <text x="162" y="22" font-size="16">Z</text>
      </g>
      <g class="robo-duvida" font-family="JetBrains Mono,monospace" font-weight="800" fill="#66fcf1">
         <text x="40" y="34" font-size="15">?</text>
         <text x="150" y="28" font-size="19">?</text>
         <text x="62" y="18" font-size="12">?</text>
      </g>
   </g></g>
</svg>`;
