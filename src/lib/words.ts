export const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "a, b and c" */
export const list = (words: readonly string[]) =>
  words.length < 2 ? (words[0] ?? "") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

export const money = (n: number) => `$${n.toLocaleString("en-US")}`;

/** "The tall one" is "the tall one" in the middle of a sentence. Rosa is still Rosa. */
export const inside = (name: string) =>
  /^(the|my|our|me)\b/i.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name;

const numbers = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];
export const inWords = (n: number) => numbers[n] ?? String(n);

/** Splits a line where somebody writing it would run out of room. */
export function wrap(text: string, most: number) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length > most) lines.push(word);
    else lines[lines.length - 1] = last ? `${last} ${word}` : word;
  }
  return lines;
}
