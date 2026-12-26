---
title: "LedgerLab"
summary: "A blockchain in the browser that you can edit, mine and break, to see exactly why one change ruins every block after it."
date: 2025-10-25
side: software
featured: false
order: 15
tags: ["TypeScript", "React", "SHA-256", "Playwright"]
repo: "https://github.com/JeyaVardhan-L/LedgerLab"
cover: ./cover.png
demo: "https://jeyavardhan-l.github.io/LedgerLab/"
specs:
  - { label: "Labs", value: "Hash, block, chain, guided lessons" }
  - { label: "Hashing", value: "SHA-256, written by hand" }
  - { label: "Tests", value: "42 unit, 3 in a real browser" }
---

Blockchains are usually explained with diagrams. LedgerLab lets you break one. Change a word in an old block and watch it, and every block after it, turn invalid.

## The labs

1. **Hash Lab.** Type anything and see its SHA-256 hash. Change one letter and about half of the 256 bits flip.
2. **Block Lab.** Edit a block until its hash no longer matches, then mine it: search for a number that gives the hash enough leading zeros.
3. **Blockchain Lab.** Tamper with a chain of four blocks, then repair it by mining again from the first broken one.
4. **Lessons.** Guided steps with hints, and a question about 51% attacks.

## Why I wrote my own SHA-256

The browser has one built in, but it only answers asynchronously. The labs hash on every keystroke and thousands of times while mining, so a plain function kept the code simple. It is checked against published test vectors and against Node's own implementation.

## Limits

There is no network, no wallet and no real currency. Repairing a chain is easy here because you hold all the computing power. The lessons explain why that isn't true on a real network, but the app doesn't simulate one.
