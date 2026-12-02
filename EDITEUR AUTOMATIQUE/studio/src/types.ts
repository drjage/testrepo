export type Scene = {
  /** Fichier dans public/ (vidéo ou photo). Sans média : fond de couleur. */
  media?: string;
  /** Texte affiché en haut de la scène. */
  texte?: string;
  /** Durée en secondes. */
  duree: number;
  /** Pour un clip : seconde du clip où la scène commence (par ex. 3 pour couper les 3 premières secondes). */
  debutClip?: number;
  /** Garder le son du clip (par ex. une personne qui parle). */
  son?: boolean;
};

export type SousTitre = {
  /** Secondes depuis le début de la vidéo finale (intro comprise). */
  debut: number;
  fin: number;
  texte: string;
};

export type PromoProps = {
  couleur: string;
  nomHopital: string;
  /** Fichier logo dans public/. Sans logo : pastille avec une croix. */
  logo?: string;
  titre: string;
  sousTitre?: string;
  scenes: Scene[];
  sousTitres?: SousTitre[];
  /** Fichier musique dans public/. */
  musique?: string;
  /** De 0 à 1. Par défaut 0,35. */
  volumeMusique?: number;
  whatsapp: string;
  appelAction?: string;
};

/** Durées fixes en secondes. */
export const INTRO = 3;
export const OUTRO = 4;
