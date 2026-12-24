// What Your Empty Mug Texts You at 3 PM — make.fun entry v2
// "Removed From the Group Chat".
//
// Rebuild note: an earlier v2 builder session produced this
// line and repo at commit c362b0d, but phase-2 transcript
// checking could not be completed from that session, and a
// later local edit was left uncommitted. Re-bundling cannot
// invent assistant turns, so under the user's fresh approval
// at 09:37 VN 24/12/2026 this session rebuilds for real:
// verify live, rewrite main.ts in one message, playtest,
// revise in a separate message, commit/push, kit-check
// without transcripts, then stop before bundle/submit so
// the parent can export this finished session plus usage.
//
// Live verify in this session (verify-live.mjs,
// 2026-12-24T02:37:47Z = 09:37 VN 24/12/2026): status open,
// acceptingSubmissions true, entryFeeUsd null, entry_fee
// null, can_submit true, entries_made 1, entries_kept 1
// (only v1 exists; no v2 submitted yet), submissionCount
// 2,181, paidPlaces 5, pot $2.02, deadline
// 2026-12-24T09:07:00Z (16:07 VN 24/12). Blind rounds:
// judged 2, ranked [1216, 1467, null], next_at is the
// deadline, so this v2 counts only in the final round.
// No fee appeared; had one appeared, or entries_made
// exceeded 1, this build would stop instead of paying.
//
// Contract (kit RULES.txt, kit competition slug
// u-luna-dev-what-your-empty-mug-texts-you-at-3-pm-bb82c7d6):
// main.ts writes ONE text to /output/entry.txt (ENTRY_OUT
// overrides the path for local playtests), UTF-8, 1-160
// characters, a single line, not only whitespace. The judge
// first checks the line clearly is a text from the empty
// desk mug at 3 PM begging a refill, then weighs twist,
// mug voice, tightness inside the cap, and clean everyday
// humour that pays off by the last word.
//
// Field scan from the first v2 build (2,000 readable
// titles, 40 pages): crowded title words empty 571, refill
// 213, coffee 68, kettle 54, ring 44, water 42, holder 36,
// plant 34, email 29, bottle 28, meeting 20, pens 19.
// Fresh ground in that scan: group 2, chat 3, removed 0,
// admin 0, self-care 0, decaf 10 never paired with
// self-care or a group-chat removal, and no title
// duplicating "Removed From the Group Chat". This session's
// verify sample (2,181 submissions) still shows the busy
// motifs: pen holder, kettle has noticed, refill-or-I-tell
// -the-kettle, timestamp ledgers, HR complaint. So the
// differentiator stays social-admin power: the mug runs
// the group chat and has already acted, instead of
// threatening, begging silently, or filing an office
// complaint like the crowd. Mechanism: penalty already
// executed (removal), refill named as the price of
// rejoining, decaf judged in the final beat.
//
// Candidates weighed, each a different mechanism, counts
// exact:
//  1. group-chat admin, long form (109): It's 3, I'm empty,
//     so I removed you from the group chat. Refill me with
//     real coffee — decaf is not self-care.
//  2. mute/unmute (100): It's 3, I'm empty, and I've muted
//     this chat. Refill me and I'll unmute you before your
//     next meeting.
//  3. left with kettle (106): 3 PM, empty again. I just left
//     your group chat and took the kettle with me. Refill me
//     to get us both back.
//  4. pinned admin note (111): It's 3 and I'm empty. As
//     admin of this chat, I'm pinning one message: refill
//     me, real coffee, no decaf excuses.
//  5. performance review (109): It's 3, I'm empty, so
//     consider this your performance review: refill me
//     before I forward it to the whole team.
//  6. status update (107): 3 PM. Empty. I updated my status
//     to 'in a relationship with the kettle.' Refill me and
//     I'll change it back.
//  7. shorter removal (96): It's 3, I'm empty, so you're out
//     of the group chat. Refill me to rejoin. Decaf is not
//     self-care.
//  8. explicit 3 PM opening (99): 3 PM, I'm empty, so I
//     removed you from the group chat. Refill me to rejoin.
//     Decaf is not self-care.
//
// Why the final line beats them: mute is the crowded
// silence-for-refill motif; left-with-kettle and status
// drag back to the kettle cluster; the pinned note only
// announces, it does not punish; performance review sits
// in the office/HR cluster. The 96-char short form loses
// the mug as actor — "I removed you" proves the mug is
// the admin who texted, which is both the joke and the
// judge's first gate. The 99-char "3 PM," opening reads
// like a timestamp ledger; "It's 3" is how a person (or
// mug) actually texts, and the bounty context fixes it as
// afternoon. The 109 long form spends words on "with real
// coffee" that the decaf clause already implies, and
// leaves the refill unconnected to rejoining.
//
// Final line (101/160, one line, first person, explicit
// 3 + empty + refill), locked by the user for this v2:
// three text-message beats — the removal already happened,
// refill is the price of rejoining, and "Decaf is not
// self-care." lands last as the mug's judgement on the
// fake refill. Setup, penalty, price, and attitude each
// get one clean beat inside 101 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "It's 3, I'm empty, so I removed you from the group chat. Refill me to rejoin. Decaf is not self-care.";

// Playtest of the one-message write above, before this
// revision: ENTRY_OUT=/tmp/empty-mug-v2b-entry.txt
// node main.ts exited 0, printed the line and
// "(101/160 characters, 1 line)"; the file held 102 bytes
// = 101 content characters + the final newline, exactly
// one line, byte-for-byte the locked final line, no stray
// whitespace. Revision that followed (this separate
// message, wording unchanged): extract the inline checks
// into validateEntry so the gate is one named, testable
// unit, and reject consecutive internal whitespace too —
// a double space survives trim/control checks yet reads
// as careless typing to a judge comparing tightness.
//
// Gate: 1-160 characters counted as Unicode code points
// ([...text]), not UTF-16 units, so an emoji or accented
// edit later is measured the way a reader counts. Reject
// line breaks, control characters, blank/padded text, and
// doubled spaces explicitly instead of silently fixing
// them, so a wording edit fails loudly here rather than
// at judging.
const LIMIT = 160;

function validateEntry(text: string): number {
  const count = [...text].length;
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (text !== text.trim() || text.trim().length === 0) {
    throw new Error("entry must not be blank or padded with whitespace");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain consecutive spaces");
  }
  if (count < 1 || count > LIMIT) {
    throw new Error(`entry is ${count} characters, gate allows 1-${LIMIT}`);
  }
  return count;
}

const count = validateEntry(line);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${count}/${LIMIT} characters, 1 line -> ${out})`);
