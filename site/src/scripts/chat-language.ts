/**
 * Lea answers in English or Spanish on any page, so each bubble says which one it is. Without it, a
 * screen reader reads a Spanish answer on an English page with an English voice (WCAG 3.1.2).
 */
const SPANISH = /[¿¡ñáéíóú]|(?<![a-z])(?:el|la|los|las|de|que|para|con|tu|una|un|por|es|en)(?![a-z])/gi;
const ENGLISH = /(?<![a-z])(?:the|and|to|you|your|of|is|for|with|it|we|can|what|do)(?![a-z])/gi;

export function languageOf(text: string, fallback: string): string {
  const es = text.match(SPANISH)?.length ?? 0;
  const en = text.match(ENGLISH)?.length ?? 0;
  if (es === en) return fallback;
  return es > en ? 'es' : 'en';
}
