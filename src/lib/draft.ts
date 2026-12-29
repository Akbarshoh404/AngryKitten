/**
 * Unfinished facts are written in [square brackets] in the content files.
 * They are never shown to visitors: replace the brackets with the real value and it appears by itself.
 */
export const isDraft = (value: string): boolean => /\[[^\]]*\]/.test(value);

/** Drops a "[Draft note]" in front of finished text. */
export const withoutNote = (value: string): string => value.replace(/^\[[^\]]*\]\s*/, '');

/** Fills {key} with the value. While the value is a draft, the sentence (or " · " part) around it is left out. */
export function fillFact(text: string, key: string, value: string): string {
  const mark = `{${key}}`;
  if (!isDraft(value)) return text.replaceAll(mark, value);
  return text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) =>
      sentence
        .split(' · ')
        .filter((part) => !part.includes(mark))
        .join(' · '),
    )
    .filter(Boolean)
    .join(' ');
}
