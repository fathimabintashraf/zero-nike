# Nike Pegasus 43 – Phone Product Page Plan

Screen width: 375px
Product: Nike Pegasus 43, Black/White-Volt (style HV7521-001)
Price: $140.00
Launch date on stock list: 10 December 2026
Source for sizes and stock: "Pegasus 43 size and stock list.json" (26 sizes)


## Basic layout rules

- Page width is 375px. Text and buttons sit inside a 16px margin on the left and right, so the usable content width is 343px.
- The product photo is the only thing that runs the full 375px, edge to edge.
- Every tappable thing is at least 44px tall so it's easy to hit with a thumb.
- Gap between sections: 24px.
- Order, top to bottom: photo, price, sizes, tech copy, reviews. Nothing else goes between them.


## What's visible on the first screen (before any scrolling)

A 375px-wide phone usually shows about 630px of page once the browser bars are taken out. On smaller phones with the browser bars fully showing (like an iPhone SE), it can be as little as about 550px. The plan is built so the important parts fit in the smaller case.

Top to bottom, the first screen shows:

- Slim site bar with the logo, search and bag icons: 48px (assumed. Remove it if the page shouldn't have one)
- Product photo: 300px
- Name and price: 72px
- "Select Size" heading and "Size Guide" link: 40px
- The first rows of size buttons:
  - About 630px screen: the first 3 rows (9 sizes, M 3.5 / W 5 through M 7.5 / W 9) show, with the 4th row just peeking in at the bottom edge. The peek tells the runner there's more to scroll.
  - About 550px screen: only the first row (3 sizes) shows.

Running total: 48 + 300 + 72 + 40 = 460px before the first size button.

So on every phone, the runner sees the shoe, the price and the start of the size buttons without scrolling. Tech copy and reviews always come after scrolling.


## Section 1 – Product photo

What it contains
- One main photo of the Pegasus 43 in Black/White-Volt, shot from the side on a plain light background.
- The runner can swipe left or right to see more photos (top view, sole, heel, on foot).
- Small dots at the bottom of the photo show how many photos there are and which one is showing.

Size
- Full width, 375px wide by 300px tall (a slightly wide 5:4 shape). A square photo would be 375px tall and would push the price and sizes too far down.
- The shoe should fill most of the frame so it still looks big at this height.

What the runner does here
- Swipe sideways to see other angles.
- Optional: tap to open the photo full screen, and pinch to zoom.
- An up-and-down swipe on the photo just scrolls the page as normal. Only a sideways swipe changes the photo.


## Section 2 – Price (right under the photo)

What it contains
- Line 1: "Nike Pegasus 43" on the left and "$140" on the right, both in bold, on the same line. This keeps the price directly under the photo.
- Line 2: "Black/White-Volt" in smaller grey text, so the runner knows which color they're looking at.

Size
- About 72px tall, counting 16px of space above and 12px below.

What the runner does here
- Nothing to tap. Just reading.


## Section 3 – Size buttons

What it contains
- A heading line: "Select Size (US)" on the left, and a "Size Guide" text link on the right.
- 26 size buttons, one for each size on the stock list, using the stock list's labels exactly (for example "M 10.5 / W 12").
- The buttons go left to right, top to bottom, in the stock list's own display order, from smallest to largest.

Layout
- 26 buttons can't fit in one line across a 375px screen, so they wrap onto new lines: 3 buttons per line, 9 lines in total.
- Each button is about 109px wide and 48px tall, with an 8px gap between buttons.
- Labels are 14px, medium weight, and centered. The longest labels, like "M 10.5 / W 12" and "M 15.5 / W 17", need to be checked to make sure they fit on one line. If they don't, drop to 13px text, or put "M 10.5" and "W 12" on two lines inside the button.

The real sizes, in order, as they appear on screen:

- Row 1: M 3.5 / W 5 (SOLD OUT) · M 4 / W 5.5 · M 4.5 / W 6
- Row 2: M 5 / W 6.5 · M 5.5 / W 7 · M 6 / W 7.5
- Row 3: M 6.5 / W 8 · M 7 / W 8.5 · M 7.5 / W 9
- Row 4: M 8 / W 9.5 · M 8.5 / W 10 · M 9 / W 10.5
- Row 5: M 9.5 / W 11 · M 10 / W 11.5 (SOLD OUT) · M 10.5 / W 12
- Row 6: M 11 / W 12.5 · M 11.5 / W 13 · M 12 / W 13.5
- Row 7: M 12.5 / W 14 · M 13 / W 14.5 · M 13.5 / W 15
- Row 8: M 14 / W 15.5 · M 14.5 / W 16 · M 15 / W 16.5
- Row 9: M 15.5 / W 17 (SOLD OUT) · M 16 / W 17.5 (SOLD OUT) · (empty spot)

How sold-out sizes look and behave
There are 4 sold-out sizes: M 3.5 / W 5, M 10 / W 11.5, M 15.5 / W 17 and M 16 / W 17.5.
- They stay in their normal place in the order. They are not hidden, not moved to the end and not grouped together. For example, M 10 / W 11.5 stays between M 9.5 / W 11 and M 10.5 / W 12.
- They're the same size as the other buttons, but greyed out: a light grey fill, grey text and a faint grey border.
- They can't be tapped. Tapping one does nothing: no highlight, no selection, no message.
- Screen readers announce them as "M 10 / W 11.5, sold out, unavailable" so the runner doesn't depend on the color alone.
- The very first button (M 3.5 / W 5) is sold out, so the first thing the runner sees in the size area is a grey button. That's expected, and it follows the rule.

How the other buttons look
- Available: white fill, thin dark grey border, black text.
- Selected: black fill, white text. Only one size can be selected at a time. Tapping a different size moves the selection.

Low stock (optional detail)
- The stock list marks 5 sizes as low stock: M 4 / W 5.5, M 9 / W 10.5, M 9.5 / W 11, M 11 / W 12.5 and M 15 / W 16.5.
- These buttons look exactly the same as other available buttons.
- When the runner selects one of them, a short line appears under the size buttons: "Just a few left in this size." No exact numbers are shown.

Size of the section
- Heading line: 40px
- Size buttons: 9 rows × 48px, plus 8 gaps × 8px = 496px
- Space for the low-stock line under the buttons: about 32px
- Total: about 570px

What the runner does here
- Tap a size to select it. This is the main action on the page.
- Tap "Size Guide" to open a size chart, on its own sheet or page, that shows US men's, US women's and EU sizes. The EU sizes are on the stock list but aren't on the buttons.

"Add to Bag" bar
- The bar only appears after the runner selects a size. Before that it isn't there, so the first screen stays exactly as planned above.
- It's pinned to the bottom of the screen and stays there while the runner scrolls through the rest of the page.
- It runs the full 375px width and is 72px tall.
- It shows the chosen size and the button together, for example "M 10.5 / W 12 · Add to Bag". The button inside the bar is 48px tall.
- If the runner taps a different size, the bar updates to show the new size.
- Sold-out sizes can't be selected, so the bar never appears for them.


## Section 4 – Tech copy

What it contains
- A heading, for example "Built for Daily Miles".
- A short intro of 2 to 3 sentences about what the shoe is for.
- A simple list of specs, with the label on the left and the value on the right:
  - Cushioning: [foam type – to confirm with the product team]
  - Drop (heel to toe): [mm – to confirm]
  - Weight: [g / oz, and which size it was weighed in – to confirm]
  - Stack height: [heel / forefoot mm – to confirm]
  - Best for: [for example, everyday road running – to confirm]
  - Style code: HV7521-001 (from the stock list)
- The stock list only covers sizes, price and stock. It has no specs, so every spec value above is a placeholder until the product team gives the real numbers.

Size
- Heading: 40px
- Intro: about 72px (3 lines)
- Spec list: 6 lines × 44px = about 264px
- Total: about 380px

What the runner does here
- Reading only.
- Optional: a "Read more" link if the intro is longer than 3 lines, so the section doesn't get any taller.


## Section 5 – Reviews

What it contains
- A summary line at the top: the star rating (for example 4.6 out of 5) and the number of reviews (for example "212 reviews").
- The 3 most helpful reviews. Each one shows the stars, a short title, the first 3 lines of the review text, the reviewer's first name and the date.
- Optional: one small "fit" line from the reviews, for example "Most runners say: true to size." This is useful because it's right after the size buttons.
- A full-width "See All Reviews" button at the bottom.
- There's no review data in the stock list, so the numbers above are only examples.

Size
- Summary: about 80px
- 3 reviews at about 130px each: about 390px
- "See All Reviews" button: 48px, plus space around it
- Total: about 540px

What the runner does here
- Tap "See All Reviews" to open the full list.
- Optional: tap "More" on a review to read the whole thing.


## Total page height (rough)

- Site bar: 48px
- Photo: 300px
- Price: 72px
- Sizes: 570px
- Tech copy: 380px
- Reviews: 540px
- Gaps between sections: about 100px
- Total: about 2,000px, or about 3 to 3.5 screens of scrolling on a 375px phone


## Open questions

1. Launch date. The stock list says the shoe launches on 10 December 2026, which is 2 days from now. If the page goes live before then, should the size buttons still be tappable, or should the page show "Coming 10 Dec" or "Notify Me" until launch?
2. Site bar. Is there a 48px site bar at the top? If not, everything on the first screen moves up by 48px. That adds about one more row of size buttons.
3. Tech specs and reviews. Real cushioning, drop, weight and stack numbers, and real review content, are needed from the product and reviews teams.
