/** Rostos do LUSM: olhos, boca e o texto da tela. */
export interface Rosto {
   olhos: [string, string];
   boca: string;
   tela: string;
}

export const rostosComuns = {
   normal: { olhos: ["^", "^"], boca: "‿", tela: "LUSM_" },
   feliz: { olhos: ["^", "^"], boca: "▽", tela: "OI!_" },
   pensando: { olhos: ["-", "-"], boca: "…", tela: "BUSCA_" },
   confuso: { olhos: ["?", "?"], boca: "~", tela: "404_" },
   surpreso: { olhos: ["O", "O"], boca: "o", tela: "UAU!" },
   dormindo: { olhos: ["-", "-"], boca: "o", tela: "zZ_" },
   ofuscado: { olhos: [">", "<"], boca: "~", tela: "CLARO!" },
   noite: { olhos: ["^", "^"], boca: "‿", tela: "NOITE_" },
   tonto: { olhos: ["@", "@"], boca: "~", tela: "TONTO…" },
   perdido: { olhos: ["?", "?"], boca: "~", tela: "404_" },
   dancando: { olhos: ["♪", "♪"], boca: "▽", tela: "♪♪♪_" },
} satisfies Record<string, Rosto>;

/** Rostos próprios do Sorte. */
export const rostosDoSorte = {
   sorte: { olhos: ["$", "$"], boca: "‿", tela: "GIRA!" },
   suspense: { olhos: ["$", "$"], boca: "o", tela: "GIRA!" },
   vencedor: { olhos: ["★", "★"], boca: "▽", tela: "SORTE!" },
} satisfies Record<string, Rosto>;

export const rostos = { ...rostosComuns, ...rostosDoSorte };
export type NomeDoRosto = keyof typeof rostos;
