/** Projetos do ecossistema lusm. (usados nos atalhos da 404). */
export interface Projeto {
   nome: string;
   endereco: string;
   descricao: string;
   cor: string;
}

export const projetos: Projeto[] = [
   { nome: "hub", endereco: "https://lusm.com.br", descricao: "Página principal com todos os projetos", cor: "#66fcf1" },
   { nome: "portfolio", endereco: "https://portfolio.lusm.com.br", descricao: "Portfólio em forma de ficha de RPG", cor: "#8b7cff" },
   { nome: "link", endereco: "https://link.lusm.com.br", descricao: "Todos os links, numa tela de BIOS", cor: "#f5b942" },
   { nome: "bancada", endereco: "https://bancada.lusm.com.br", descricao: "Testes de teclado, mouse, microfone e fone", cor: "#ff8a1f" },
   { nome: "winfacil", endereco: "https://winfacil.lusm.com.br", descricao: "Instale o Windows sem cliques", cor: "#5b9bff" },
];
