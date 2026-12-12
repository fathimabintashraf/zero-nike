# Prompt notes – Pegasus 43 phone product page

How the page was planned and built with Claude Code.

## 1. Planning prompt

Read the Pegasus 43 size and stock list, then write a page plan for a 375px-wide phone screen (saved as `phone-shoe-page-plan.md`).

Page order, top to bottom: product photo, price right under the photo, size buttons, tech copy, reviews.

Rules:
- Lay everything out for a 375px-wide screen and say what's visible before any scrolling.
- Use the real sizes from the stock list for the size buttons.
- Sold-out sizes stay in their normal place, greyed out and not tappable. Don't hide them or move them to the end.
- For each section, say what it contains, roughly how tall it is, and what the runner does there.

Follow-up: add an "Add to Bag" bar pinned to the bottom of the screen. It appears only after a size is selected, shows the chosen size and the button (e.g. "M 10.5 / W 12 · Add to Bag"), is 72px tall and full width, with a 48px-tall button.

## 2. Decisions from the stock list

- 26 sizes, labelled exactly as `size_label` (e.g. "M 10.5 / W 12"), in `display_order`.
- 4 sold out: M 3.5 / W 5, M 10 / W 11.5, M 15.5 / W 17, M 16 / W 17.5. Greyed out, not tappable, kept in place.
- 5 low stock: M 4 / W 5.5, M 9 / W 10.5, M 9.5 / W 11, M 11 / W 12.5, M 15 / W 16.5. They look like any other available size. After one is selected: "Just a few left in this size." Stock numbers are never shown.
- Price ($140) and colorway (Black/White-Volt) are the same on all 26 rows, so they show once, under the photo, not on the buttons. Name and price on one line, colorway in small grey text below.

## 3. Build prompt

> Build the Pegasus 43 product page in Next.js (App Router, TypeScript). Before writing any code, read `phone-shoe-page-plan.md` and the Pegasus 43 size and stock list.
>
> - Design for a 375px-wide phone. Page order, top to bottom: product photo, name and price, size buttons, tech copy, reviews.
> - Show the name and price on one line directly under the photo, with the colorway in small grey text below. Show these once, not on the buttons.
> - Make one size button for each row in the stock list, in `display_order`, using `size_label` exactly. Read the sizes from the stock list rather than typing them into the code.
> - Sold-out sizes (`in_stock: false`) stay in their normal place. They're greyed out, not tappable, and screen readers announce them as "sold out". Don't hide them or move them to the end.
> - Low-stock sizes look the same as other available ones. After one is selected, show "Just a few left in this size." Never show stock numbers.
> - Once a size is selected, show a 72px "Add to Bag" bar pinned to the bottom of the screen with the chosen size and a 48px button. It posts to an `/api/bag` route, which rejects sizes that are sold out or not on the list.
> - Use placeholders for the photo, tech specs and reviews. Don't make up specs.

## 4. What to hand back

> When you're done, give me: a screenshot of the first screen at 375px wide, a second screenshot with a size selected showing the Add to Bag bar, confirmation that all 4 sold-out sizes are greyed out in their normal place and can't be tapped, the result of adding an in-stock size and a sold-out size through `/api/bag`, the list of files you changed, how to run it, and anything you guessed or left as a placeholder.
>
> Also paste the complete code for every file you created or changed, each under its file path, in full. Don't shorten anything with "..." or "rest unchanged".

## 5. Secret key setup

- The backend reads `API_SECRET_KEY` from `web/.env.local` (server only).
- `.env.local` is in `.gitignore`, so it's never uploaded. `web/.env.example` shows the variable name with no value.

## Running it

```
cd web
npm install
cp .env.example .env.local   # then add your key
npm run dev                  # http://localhost:3000
```
