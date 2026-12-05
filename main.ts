// A Poem for the Last Message You Never Sent
// Writes ONE original poem to /output/entry.txt.
// Deterministic: no network, no randomness, no wall-clock time.
// Standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `At 2 a.m. the phone lights my face blue.
I type it — I miss you — then hold my thumb
over the words until they vanish, one by one,
the way snow takes a footprint.

The cursor blinks where your name should be.
I write I'm sorry. I write I was wrong.
I write it kinder, shorter, braver,
and every version sounds like someone else
trying on my voice.

Somewhere the message is still there,
unsent, in a draft that never learned your number —
a small white room where the light stays on
all night, and no one ever knocks.

I tell myself you'll never need to know.
I tell myself the silence is the kinder thing.
But some nights the phone wakes me, glowing,
and I read it again — the words I almost sent —
and they are still warm, still waiting,
still yours, still mine, still unsent.
`;

// Self-check before writing: the poem must be non-empty, plain text,
// and within the limits (task: at most 2000 characters;
// the sealed gate: 1 to 1000 characters).
if (POEM.trim().length === 0) {
  throw new Error("poem is empty");
}
if (POEM.length > 1000) {
  throw new Error(`poem is ${POEM.length} characters, over the 1000-character gate`);
}
for (const ch of POEM) {
  const code = ch.codePointAt(0) as number;
  if (code < 0x20 && ch !== "\n" && ch !== "\t") {
    throw new Error("poem contains a control character");
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
