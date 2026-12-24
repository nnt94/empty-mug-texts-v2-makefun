// What Your Empty Mug Texts You at 3 PM — make.fun entry v2
// "Removed From the Group Chat".
// Live verify 08:47 VN 24/12/2026: acceptingSubmissions true,
// status open, entryFeeUsd null, entry_fee null, can_submit
// true, entries_made 1 (the v1 "The Chip Remembers", R2
// 1,361/1,467), submissionCount 2,028, paidPlaces 5, pot
// $2.02, rounds 23:27 23/12, 07:47 + 16:07 VN 24/12; this v2
// counts only in the final round. Kit confirmed for slug
// u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6;
// competition.yaml/RULES.txt: main.ts writes ONE text to
// /output/entry.txt, UTF-8, 1-160 characters, not only white
// space. Judge first checks it clearly is a text from the
// empty desk mug at 3 PM begging a refill, then twist, mug
// voice, tightness inside the cap, clean everyday humour.
// Field scan: 2,000 readable titles (40 pages) at 08:47 VN.
// Crowded: empty (571), refill (213), kettle (54), ring (44),
// water/bottle, holder/pen, plant (34), email (29), meeting,
// tabs, bone-dry, timestamp ledger, silence-for-refill (5),
// coward (4), HR/blackmail. V1 chip/grudge/hush-money is out.
// Fresh ground measured in titles: group 2, chat 3, removed
// 0, admin 0, self-care 0; decaf appears 10 times but never
// paired with self-care or a group-chat removal, and no title
// duplicates "Removed From the Group Chat". So the mechanism
// is social-admin power: the mug controls the group chat and
// has already acted, instead of threatening like most entries.
// Eight candidates, each a different mechanism, exact counts:
//  1. group-chat admin (109): It's 3, I'm empty, so I removed
//     you from the group chat. Refill me with real coffee —
//     decaf is not self-care.
//  2. mute/unmute (100): It's 3, I'm empty, and I've muted
//     this chat. Refill me and I'll unmute you before your
//     next meeting.
//  3. left with kettle (106): 3 PM, empty again. I just left
//     your group chat and took the kettle with me. Refill me
//     to get us both back.
//  4. pinned admin note (111): It's 3 and I'm empty. As admin
//     of this chat, I'm pinning one message: refill me, real
//     coffee, no decaf excuses.
//  5. performance review (109): It's 3, I'm empty, so consider
//     this your performance review: refill me before I forward
//     it to the whole team.
//  6. status update (107): 3 PM. Empty. I updated my status to
//     'in a relationship with the kettle.' Refill me and I'll
//     change it back.
//  7. dry reaction (111): It's 3, I'm empty, and I just reacted
//     to your last message with a single dry emoji. Refill me
//     for a better one.
//  8. wi-fi password (110): It's 3, I'm empty, so I changed the
//     Wi-Fi password in my head. Refill me and I'll tell you
//     what it almost was.
// Picked #1: it states the whole brief in the first clause
// (3, empty, refill ask), the removal is a completed petty
// act only a chat admin can do — a new power for a desk mug,
// unlike v1's physical chip evidence — and the last clause
// reframes decaf, the usual fake refill, as failed self-care,
// landing the twist on the final word. The parent-approved
// draft ("The mug removed you...") was adjusted to first
// person with explicit 3/empty/refill so the judge's first
// gate (clearly a text FROM the mug) passes without inference.
// Revision pass (24/12/2026, after playtest): the 109-char
// draft passed the gate (1 line, no stray whitespace) but the
// refill was not stated as the price of getting back into the
// chat, so removal and ask sat side by side. Final 101-char
// line closes that loop ("Refill me to rejoin."), drops "with
// real coffee" because the decaf clause already names the
// fake refill, and isolates "Decaf is not self-care." as its
// own text-message sentence so the twist lands last. Rejected:
// "...real coffee to rejoin — decaf is not self-care" (119,
// same joke, more words) and "Real coffee gets you back in"
// (110, loses the explicit word refill the brief asks for).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "It's 3, I'm empty, so I removed you from the group chat. Refill me to rejoin. Decaf is not self-care.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
const LIMIT = 160;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
