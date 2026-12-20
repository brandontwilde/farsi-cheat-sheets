# Organization plan

How the material is organized, and the rules for adding to it. This document is meant to change as the material grows.

## Who it's for

Beginner and intermediate learners of spoken (Tehran) Persian. The main use is a printout at a conversation group: something everyone has in front of them, so a rule can be pointed to ("look at the subjunctive box") during a conversation or a correction.

## Two layers

**1. Essentials: the cheat sheet.** `essentials.html`, printed as one sheet of paper (front and back).

- **Front: Verbs.** Persons and endings, *budan*, how forms are built, helper + subjunctive, common stems.
- **Back: Words & Sentences.** The noun phrase, word order, question words, prepositions, connectors, fillers, numbers.

**2. Expansions: the web layer.** More detail that a learner can open up, never needed to read the sheet.

- **Inline "More"**: a `<details class="more">` at the bottom of a box. Collapsed on screen, never printed. Use it for a few extra lines: more examples, past or negative forms, the rest of a list.
- **Linked pages**: for anything larger than a few lines (conjugation cards, a verb glossary, the full Tehran sound-shift table). A box links to one with `<p class="more-link">`, which also doesn't print.

## Rules for the Essentials sheet

1. **Two printed pages, no more.** Check with `./build-pdfs.sh` that `pdf/essentials.pdf` still has 2 pages. To add something, make room: fold it into an existing table, shorten something, or move detail into an expansion.
2. **Earns a place if it comes up all the time in conversation.** Anything a learner would want pointed at in the middle of talking. Completeness is the expansion layer's job.
3. **Each box stands on its own.** The printed box must be useful without its expansion. An expansion adds to a box and never completes it.
4. **Prefer a column or row to a new box.** Example: possessive suffixes are a column of the persons table, not their own box.
5. **One home per fact.** Something on Essentials isn't repeated on an expansion page; the page goes deeper instead. (Some repetition is left over from the old pages; see "Moving existing content".)
6. **Same conventions everywhere.** Spoken Tehran first, `(formal)` only where it differs, person colors for verb forms, Persian script where it helps reading.

## Where every current section and open issue goes

### Existing content

| Now | Goes to |
|---|---|
| `reference.html` (Quick Reference) | Replaced by Essentials. All its boxes are on the new sheet. |
| `verbs.html` conjugation cards | Linked expansion of **Common Verb Stems** (front). |
| `verbs.html` Negation, "To Be" negative | Already covered in **Verb Building** and **To Be**; extra detail becomes an expansion. |
| `tips.html` Word Order rules & exceptions | Linked expansion of **Word Order** (back). |
| `tips.html` Shortened Stems | Already shown in **Common Verb Stems**; drop or merge into the verbs page. |
| `tips.html` Qarâr | Now a row in **Helper + Subjunctive**; the card's past form went into that box's expansion. |
| `tips.html` Râ | Now a row in **The Noun Phrase**; examples become its expansion. |
| `tips.html` R pronunciation, tanvin adverbs, Tehran sound shifts | A "Spoken Tehran" expansion page (sounds and spelling). Not on Essentials for now. |
| `vocabulary.html` Numbers | On Essentials; the page keeps script and larger numbers as an expansion. |
| `vocabulary.html` Time words, Family | Stay on the vocabulary page (themed word lists are expansion material). |

### Open issues

| Issue | On Essentials | In the expansion |
|---|---|---|
| #1 Question words | **Question Words** box (done in prototype) | Example sentence per word (done) |
| #2 Prepositions | **Prepositions** box: 14 most common, with + pronoun and + inke | Full list; clause forms with *inke* |
| #3 Verb glossary | Common Verb Stems stays the short list | A new glossary page linked from the stems box |
| #4 Discourse markers | **Conversation Fillers**: 8 most common | The rest of the list, with an example each |
| #5 Conjunctions | **Connectors**: 10 most common, † marks subjunctive | Full list (*magar inke*, *hamin ke*, *dar hâli ke*…) |
| #6 Chaining verbs | **Helper + Subjunctive** box | Past forms, *bâyad* in the past, more helpers (done) |
| #7 Causatives | Not on the sheet for now | A section on the verbs expansion page; the *shodan ↔ kardan* pairs may earn a line in Common Verb Stems |
| #8 Possessive suffixes | Column in **Pronouns, Endings & Possessives** | The three jobs: owner, verb object, preposition object (done) |

## Prototype status

`essentials.html` is a working draft. It is in the nav as "Essentials (draft)" next to the old pages, so the two can be compared.

- Both sides fit on one page each (US Letter).
- Working "More" expansions: Possessives, Helper + Subjunctive, Question Words.
- Links to the existing pages: stems → verbs, word order → tips, numbers → vocabulary.

## Next steps

1. Print the prototype, try it at a meetup, adjust the sheet.
2. Replace `reference.html` with Essentials and retire the "(draft)" label.
3. Reorganize the expansion pages to follow the sheet's sections: a **Verbs** page (conjugation cards, glossary, causatives), a **Words & Sentences** page (noun phrase, prepositions, connectors, fillers in full), a **Spoken Tehran** page (sounds, spelling), and **Vocabulary** (themed lists).
4. Update the open issues to point at their new homes, and close #1, #6 and #8 once Essentials replaces the Quick Reference.

## Open questions

- **Paper size.** The sheet is checked on US Letter. If it's printed on A4 too, check both.
- **Link from paper to web.** A footer with the site's address or a QR code would make the printout the way into the expansions. That needs a published URL (for example GitHub Pages).
