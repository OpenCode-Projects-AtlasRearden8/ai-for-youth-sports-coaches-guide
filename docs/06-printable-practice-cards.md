# Printable Practice Cards: How to Print, Cut, and Use Them

A practice plan on your phone is better than no plan, but a card in your pocket is better on a windy field. The [printable practice cards](../templates/practice-cards.md) are designed to be printed, folded, and carried. This short guide explains how to use them without overcomplicating your week.

## What is on a card

Each card fits the same simple structure:

- **Header:** date, age group, sport, practice length.
- **Equipment:** what you need to bring.
- **Safety note:** the one thing to watch today.
- **Time blocks:** arrival, warm-up, main skill, game, close.
- **Coaching cue:** one short sentence per block.
- **Water breaks:** marked so you do not forget.
- **Flex slot:** an extra activity if the group is fast, and a cut if you are late.

The card is not a script. It is a map. You can change the plan at the field if the kids need something different.

## Print at home or at the library

You do not need a special printer. A plain black-and-white printer is fine.

1. Open the [practice cards file](../templates/practice-cards.md).
2. If you are reading this on the web, open the HTML version in the `site/` folder after building the site, or paste the Markdown into a word processor.
3. Choose portrait orientation and normal margins.
4. Print one card per practice. If you want to reuse a card, print it once and write in pencil, or laminate it and use a dry-erase marker.
5. Fold the page in half or clip it to a clipboard.

If you do not have a printer, copy the structure onto a blank index card. The value is in the structure, not the paper.

## Build the site and print from the browser

If you are using this project locally, build the static site and open the printable card page in a browser. The print stylesheet hides the navigation and footer so the card fits cleanly on the page.

```
node tools/build-site.mjs
python3 -m http.server 8000 --directory site
```

Then open `http://localhost:8000/templates/practice-cards.html` and use your browser's print command. The page includes a print button that calls the browser's print dialog.

## Adapting a card to your sport

The soccer card uses dribbling gates, 1v1, and a small-sided game. The basketball card uses passing and a half-court game. The baseball card uses stations and a mini-game. The blank card is for any sport.

To adapt a card:

- Keep the five-block structure.
- Change the skill block to one main idea.
- Keep the game block small-sided.
- Count the number of players active at once.
- Add the equipment you actually have.
- Add one safety note specific to the sport.
- Add one rule to verify.

For example, a flag football card might use a warm-up tag game, a route-running station, a flag-pulling drill, and a small-sided game. The safety note might be "no blocking below the waist; flags on hips." The rule to verify might be "age-group restrictions on contact and rushing the quarterback."

## Writing a cue that works

A coaching cue is one short sentence that gives the player a clear picture. Good cues are concrete and positive.

- "Point your toe at the target."
- "Look at the ball until you make contact."
- "Call the pass before you throw it."
- "Keep your hips low and your eyes up."
- "After you pass, move to space."

Avoid cues that are vague or negative:

- "Do it right."
- "Don't mess up."
- "Be better."
- "Try harder."

If you cannot explain the cue in one sentence, the drill may be too complex for the age group.

## Using the card at the field

- Pull the card out at the start and set the equipment.
- Point to the first block and go. Do not read the whole card to the kids.
- Check the time at each block. If you are behind, use the cut.
- If you are ahead, use the flex activity.
- Mark water breaks with a check.
- At the end, write one note: what worked, what to change.
- Keep the card in your bag for next week. A stack of cards becomes your personal coaching library.

## Printing the safety checklist

The [no-overclaim safety checklist](../templates/safety-checklist.md) is designed to print on one page. Keep a copy in your coaching bag and one in your car. Review it before practice and after an incident. The [checklist guide](05-safety-checklist.md) explains how to use it.

## Accessibility and readability

- Use a font size large enough to read outdoors.
- Keep the card to one page.
- Use high contrast. Black text on white paper is best.
- Avoid relying on color alone. Label water breaks with words, not just a color.
- If you need a larger print, increase the font size before printing.
- Keep a digital copy as a backup, but do not depend on a phone battery.

## A note on printing costs

You do not need to print a new card every practice. Print a blank template once, laminate it, and write with a dry-erase marker. Or print five cards at the start of the season and rotate them. The goal is a usable plan, not a perfect document.

## The bottom line

A practice card turns a good plan into something you can actually run. Print it, keep it simple, and write one note after each practice. Over a season, those notes become the most useful coaching document you own.
