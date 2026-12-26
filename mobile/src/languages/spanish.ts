import { toCardinal, toOrdinal } from "n2words/es-MX";
import menus from "./spanish.menus.json";
import { teaching } from "./spanish.teaching";
import type { Language } from "./types";

export const spanish: Language = {
  name: "Spanish",
  flag: "🇪🇸",
  locale: "es-MX",
  answers: {
    simplify: (text) => text.replace(/[¿¡]/g, ""),
    article: /^(el|la|los|las|un|una) /,
  },
  numbers: {
    cardinal: toCardinal,
    ordinal: toOrdinal,
    alsoHeardAs: {
      1: ["un", "uno", "una"],
      100: ["cien", "ciento"],
    },
  },
  menus,
  teaching,
};
