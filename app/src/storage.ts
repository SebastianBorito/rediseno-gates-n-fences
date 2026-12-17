// Guarda datos en el navegador de cada persona (localStorage).
// No hay servidor: nada de esto sale del dispositivo.

export type SavedQuote = {
  id: string;
  date: string;
  product: string;
  range: string;
  name: string;
  email: string;
  phone: string;
  zip: string;
  dimensions: string;
  contactPreference: string;
  details: string;
};

const QUOTES_KEY = "gnf-quotes";
const READING_KEY = "gnf-easy-reading";

// try/catch: en modo privado el navegador puede bloquear localStorage
export function loadQuotes(): SavedQuote[] {
  try {
    const saved = JSON.parse(localStorage.getItem(QUOTES_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Devuelve false si no se pudo guardar, para avisarle a la persona
export function saveQuotes(quotes: SavedQuote[]): boolean {
  try {
    localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
    return true;
  } catch {
    return false;
  }
}

export function loadEasyReading(): boolean {
  try {
    return localStorage.getItem(READING_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveEasyReading(on: boolean) {
  try {
    localStorage.setItem(READING_KEY, on ? "1" : "0");
  } catch {
    // sin almacenamiento, el ajuste dura solo esta visita
  }
}
