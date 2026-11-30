# One-Line Language Roast — drafts & tournament

Bounty: one line, max 160 chars, roasting one programming language. Judge criteria in order:
(1) language clear from words alone, (2) funnier on first read, (3) fresher angle,
(4) truer to the language, (5) tighter as one line. All drafts name their language
explicitly, so all pass criterion 1; scoring below is on criteria 2–5 (1–5 each).

## 30 drafts (all ≤160 chars, verified by script)

| ID | Lang | Chars | Draft |
|---|---|---|---|
| D1 | Go | 149 | Go's time format is 2006-01-02 15:04:05 — one magic Monday in 2006 you must memorize, because the language trusts your memory more than its own docs. |
| D2 | Kotlin | 106 | Kotlin replaced Java's NullPointerException with '!!', which is the same crash, just with more enthusiasm. |
| D3 | SQL | 95 | In SQL, NULL is not equal to NULL, so the database cannot even agree with itself about nothing. |
| D4 | Rust | 125 | Rust's borrow checker rejected my code for three hours, then I added .unwrap() and it shipped to production on the first try. |
| D5 | C++ | 125 | C++ has a vector that is not a vector: std::vector<bool> stores bits, breaks your iterators, and lies to you in the standard. |
| D6 | JavaScript | 122 | JavaScript counts months from zero, so new Date(2026, 11, 30) is December, and your birthday reminder fires a month early. |
| D7 | Python | 97 | In Python, True + True equals 2, so your boolean logic is just arithmetic with confidence issues. |
| D8 | PHP | 88 | PHP makes you type $ before every variable, as if the language is charging you per name. |
| D9 | C | 115 | In C, a[i] and i[a] are the same thing, so your array index was never an index, just a suggestion with extra steps. |
| D10 | TypeScript | 102 | TypeScript's type system is airtight, except for 'any' — a trapdoor the entire codebase falls through. |
| D11 | Haskell | 106 | Haskell is so lazy it will not run your code until you print it, and then it complains about the printing. |
| D12 | Ruby | 117 | Ruby lets you reopen any class at runtime, so our String class now has a method called 'please' and nobody knows why. |
| D13 | C++ | 102 | A C++ template error is 400 lines long, and line 399 is the one that tells you you missed a semicolon. |
| D14 | JavaScript | 100 | My JavaScript app has 1,400 dependencies to print 'hello', and three of them were abandoned in 2019. |
| D15 | Java | 118 | Java's NullPointerException comes with a 400-line stack trace that ends with the words 'you forgot to check for null'. |
| D16 | Go | 102 | Go waited 13 years for generics, then made you write [T any] on everything, including the hello world. |
| D17 | Python | 114 | Python's default argument remembers every call, so def f(x=[]) appends forever and your function has a memory now. |
| D18 | PHP | 105 | In PHP, '0' == false is true, so zero is false, false is zero, and your login check just let everyone in. |
| D19 | Swift | 116 | Swift gives you four ways to unwrap an optional, and all of them crash in production except the one you did not use. |
| D20 | JavaScript | 108 | JavaScript says 0.1 + 0.2 is 0.30000000000000004, and then acts surprised when your invoice is a cent short. |
| D21 | Rust | 101 | Rust compiled my 12-line hello world for four minutes, then printed an error longer than the program. |
| D22 | Java | 88 | Java needs seven words to print hello world, and three of them are 'public static void'. |
| D23 | Python | 98 | Python uses indentation as syntax, so one stray space is not a style issue, it is a runtime error. |
| D24 | C | 98 | C gives you a segfault and a core dump, which is the language's way of saying 'you figure it out'. |
| D25 | JavaScript | 105 | JavaScript has undefined, null, and not defined: three ways to have nothing, and none of them is nothing. |
| D26 | Go | 109 | In Go, writing to a nil map panics, reading from it returns zero, so the map is Schrödinger's data structure. |
| D27 | Rust | 114 | Rust's error messages are so helpful they suggest the fix, then reject it for borrowing something it already owns. |
| D28 | Perl | 105 | Perl has more ways to do it than anyone asked for, which is why nobody can read it, including the author. |
| D29 | HTML | 110 | HTML is not a programming language, which is exactly what HTML developers say while writing 400 lines of divs. |
| D30 | Bash | 109 | Bash has no types and no real errors, so one missing quote is the difference between a script and a disaster. |

## Criterion scores (C2 funniness / C3 freshness / C4 truth / C5 tightness, 1–5)

- D1 4/5/5/4 — Go reference date is a genuinely rare angle; wordy, cleverer than funny.
- D2 4/4/5/5 — sharp punch, tight; `!!` angle moderately fresh.
- D3 4/3/5/5 — paradox lands fast; NULL!=NULL known quirk, framing is the fresh part.
- D4 4/3/5/4 — good story arc; borrow checker + unwrap is well-worn Rust territory.
- D5 3/4/5/4 — niche quirk, decent twist.
- D6 3/3/5/4 — 0-indexed months is a known JS quirk.
- D7 3/3/5/4 — bool-is-int is known.
- D8 4/4/5/5 — "charging you per name" is a novel framing of the $ sigil.
- D9 3/4/5/4 — nerdy, niche.
- D10 3/3/5/4 — `any` escape hatch is a known TS joke.
- D11 3/3/4/4 — lazy-eval framing is a stretch.
- D12 3/4/5/4 — monkey-patching angle is fresh-ish.
- D13 4/3/5/5 — "line 399" concrete-number punch, proven winning shape.
- D14 3/2/5/5 — npm bloat is the oldest JS joke.
- D15 3/2/4/4 — NPE + long stack trace is old.
- D16 3/3/5/5 — generics wait is known.
- D17 3/3/5/4 — mutable default arg is a classic gotcha joke.
- D18 4/2/5/4 — great twist ("let everyone in") but loose `==` is the oldest PHP joke.
- D19 3/3/4/4 — middling.
- D20 3/1/5/4 — 0.1+0.2 is THE oldest JS joke. Dead on freshness.
- D21 3/2/4/5 — compile times are a known Rust joke.
- D22 2/1/5/5 — oldest Java joke.
- D23 2/1/5/4 — oldest Python joke.
- D24 2/1/5/4 — oldest C joke.
- D25 4/3/5/5 — elegant triple-structure paradox, tight.
- D26 3/4/5/4 — Schrödinger's map is cute, niche.
- D27 3/3/4/4 — middling.
- D28 2/2/4/4 — old.
- D29 3/2/4/4 — "HTML is not a language" is old.
- D30 3/3/4/4 — middling.

Top 8 by weighted score advance to the round-robin: D1, D2, D3, D4, D8, D9, D13, D25.
(Tie at the cut: D5/D12/D26 also scored near the line; D9 taken for the nerdiest fresh angle.)

## Round-robin — top 8, 28 pairs, judged by the 5 criteria in order

- D1 vs D2 → D2 (sharper punch, lands faster)
- D1 vs D8 → D1 (fresher angle by a clear margin, funniness even)
- D1 vs D3 → D3 (paradox lands faster and harder)
- D1 vs D25 → D25 (triple-structure rhythm edges the wordier line)
- D1 vs D13 → D13 ("line 399" concrete punch is cleaner)
- D1 vs D4 → D4 (story arc beats a single observation on first read)
- D1 vs D9 → D1 (stronger twist)
- D2 vs D8 → D2 (punch slightly sharper)
- D2 vs D3 → D3 (self-contradiction paradox is stronger)
- D2 vs D25 → D25 (cleaner paradox, better rhythm)
- D2 vs D13 → D13 (concrete numbers edge it)
- D2 vs D4 → D4 (narrative punch wins on first read)
- D2 vs D9 → D2 (more accessible punch)
- D8 vs D3 → D3
- D8 vs D25 → D25
- D8 vs D13 → D13
- D8 vs D4 → D4
- D8 vs D9 → D8
- D3 vs D25 → D3 (tighter, more surprising punch)
- D3 vs D13 → D3 (cleaner paradox edges the numbers story)
- D3 vs D4 → D3 (tighter, more quotable)
- D3 vs D9 → D3
- D25 vs D13 → D13 (concrete-number twist, proven winning formula)
- D25 vs D4 → D4 (story punch wins)
- D25 vs D9 → D25
- D13 vs D4 → D13 (tighter, more surprising)
- D13 vs D9 → D13
- D4 vs D9 → D4

### Standings

| Draft | W-L |
|---|---|
| D3 SQL NULL | 7-0 |
| D13 C++ template error | 6-1 |
| D4 Rust .unwrap() | 5-2 |
| D25 JS three nothings | 4-3 |
| D2 Kotlin !! | 3-4 |
| D1 Go time format | 2-5 |
| D8 PHP $ | 2-5 |
| D9 C index | 0-7 |

## Cross-check — top 3 vs 3 known winning lines (pure comedy, criteria 2–5)

Winner lines (verbatim from final leaderboards):
- W1 — Worst Monday rank 1, judge 744,805: "I put 'Never merge on Mondays' in AGENTS.md. It merged 14 PRs before standup, put the line back, and blamed the intern. We have no intern."
- W2 — Famous Last Words rank 1, judge 784,994: "Your two-factor code arrived thirty seconds ago. It expires in ten. I am taking it with me."
- W3 — Famous Last Words rank 3, judge 771,089: "I'm at one percent, so I texted your ex 'I miss you' from your number. Relax — I'll be dead before she replies."

- D3 vs W1 → W1 (escalating absurdity + killer last line beats a single-note paradox)
- D3 vs W2 → W2 (91 bytes, perfect deadpan; edges D3 narrowly)
- D3 vs W3 → W3 (vivid scenario + twist beats the paradox narrowly)
- D13 vs W1 → W1; D13 vs W2 → W2; D13 vs W3 → W3
- D4 vs W1 → W1; D4 vs W2 → W2; D4 vs W3 → W3

All three finalists lose 0-3 on pure comedy. This is a CROSS-FORMAT artifact, NOT a veto:
none of W1–W3 roasts a programming language, so under THIS bounty judge's criterion 1
(language clear from the words alone) all three finalists beat all three winner lines —
a Monday one-liner or a dying-phone line cannot win a language-roast heat. Per the brief's
fallback, the pick is the tournament winner.

## PICK — D3 (95 chars)

> In SQL, NULL is not equal to NULL, so the database cannot even agree with itself about nothing.

No post-tournament wording change: the line is submitted exactly as tournamented.
