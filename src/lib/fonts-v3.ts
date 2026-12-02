import { Geist, Geist_Mono } from "next/font/google";

// Lettertypes van het v3-ontwerp (Geist). Alleen elementen binnen .hc-root gebruiken ze;
// de rest van de site blijft op Noto.
const geist = Geist({ subsets: ["latin", "latin-ext"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const v3FontVariables = `${geist.variable} ${geistMono.variable}`;
