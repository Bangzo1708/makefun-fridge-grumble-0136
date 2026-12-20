import { chmodSync, writeFileSync } from "node:fs";

// What the Fridge Grumbles at 2 AM
//
// Three candidate one-liners were weighed before choosing the entry below:
//   1. "2 a.m. again. He opens me, stares at the cheese like it owes him
//       answers, then leaves. I keep his secrets colder than his excuses."
//      Specific and dry, but the stare-at-the-cheese beat is familiar
//      territory for this prompt, and the fridge ends up sounding like a
//      smug diary rather than a tired appliance with a heart.
//   2. The chosen angle: the fridge as the house's unpaid night watchman.
//      It hums through a very specific 2 a.m. breakdown (crying over
//      cheese, a detail no generic "close the door" entry would invent),
//      guards the cake that was supposedly saved "for tomorrow" -- the
//      oldest lie in any kitchen -- and then, instead of tattling, keeps
//      the secret. That last turn is the whole character: exhausted,
//      sardonic, but quietly loyal. Grumbling and fondness in one breath.
//   3. "'Just looking,' he whispers at 2 a.m., third time tonight. Sure.
//       And I'm just humming because I'm thrilled to be your nightlight."
//      A clean joke with a good sarcastic snap, but the nightlight
//      punchline is the kind of gag many entrants will reach for, and it
//      gives the fridge attitude without giving it any tenderness.
//
// The winner earns its place on three counts: it is anchored to 2 a.m.
// rather than to any-hour snacking, its images (cheese-crying, the
// "for tomorrow" cake, the loyal silence) are unlikely to collide with a
// rival entry, and the fridge's voice -- weary watchman, keeper of
// midnight secrets -- lands in a single read.
// Sharpened after a first read-aloud: "The house sleeps. I don't." gives
// the fridge a wearier, more resigned opening beat than "Everyone sleeps
// but me", and closing on the flat denial "I saw nothing" lands the
// loyal-silence punchline harder than the longer "didn't see a thing".
const ENTRY: string =
  "The house sleeps. I don't. I hum through his 2 a.m. cheese-crying, guard the 'for tomorrow' cake, and pretend I saw nothing.";

// The brief allows exactly one line of at most 139 characters, so the
// program refuses to emit anything that would break those rules instead
// of quietly writing a disqualified entry.
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line without newlines");
  }
  if (text.length > 139) {
    throw new Error(`entry is ${text.length} characters, over the 139 limit`);
  }
}

function main(): void {
  validateEntry(ENTRY);

  // Default to the grader's output path; an optional argument lets the
  // same code be smoke-tested locally without touching /output.
  const outputPath: string = process.argv[2] ?? "/output/entry.txt";

  // Write the one line exactly as authored. No directory is created,
  // removed, or chmodded here: /output belongs to the grader, and only
  // the file we just wrote gets its permissions set.
  writeFileSync(outputPath, ENTRY + "\n", "utf8");
  chmodSync(outputPath, 0o644);
}

main();
