# Plan: Aurelia hotel website

Spec: `_specs/aurelia-hotel-website.md`
Branch: `claude/feature/aurelia-hotel-website`
Status: implemented, not committed

## Context
The spec asks for a single-page, English website for the Aurelia hotel in plain HTML, CSS and JavaScript, with a booking form that is visual only. There is no site code in the repo yet.

Decisions made while planning:
- The second color is `#FFF83F` (the spec's `#FFF83` is missing a digit).
- **No tests.** This overrides the spec's "Testing Guidelines" section: no `tests/` folder, `package.json` or dependencies.

## Files (all new, in the repo root)
- `index.html`
- `styles.css`
- `script.js` (classic script with `defer`, so it works from `file://`)

## `index.html`
- `<title>` includes "Aurelia". Add a viewport meta tag and an inline SVG favicon.
- Header: "Aurelia" text wordmark and anchor links to About, Rooms, Amenities, Booking and Contact.
- `#hero`: short introduction and a "Book a room" link to `#booking`.
- `#about`: brief description.
- `#rooms`: **one** room card (a double room for 2 people) with name, description and price per night.
- `#amenities`: list of what the hotel offers.
- `#booking`: form with visible `<label>`s:
  - full name, email, phone (`tel`)
  - check-in and check-out (`date`)
  - guests (`select`: 1 or 2)
  - room type (`select` with the one room, same name as the card)
  - special requests (`textarea`, marked optional)
- `footer#contact`: address, phone and email.
- All hotel details are placeholder content.
- A photo carousel sits above the hero, using web-sized copies in `images/carousel/` (added after the first version). Other visuals are CSS gradients and shapes.

## Form behavior
- `<form novalidate>` with no `action`. No required fields or date checks (left to the later version).
- The submit button is `disabled` in the HTML and enabled by `script.js`. A disabled submit button also blocks Enter-key submission, so without JavaScript nothing is sent or reloaded.
- A `<noscript>` note says online booking is not available yet.
- `script.js` handles `submit`: calls `preventDefault()` and shows "Online booking is not available yet." in a `role="status"` element. Entered values stay.

## `styles.css`
- Palette as CSS variables: `#2391FF` (blue), `#FFF83F` (yellow), `#FFCD54` (gold), `#F70063` (pink), plus white and a dark navy for text.
- Readability: dark text on the yellow and gold; white text on blue or pink only at large, bold sizes.
- Mobile-first layout with tablet and desktop breakpoints. Navigation wraps on narrow screens (no JavaScript menu). Form is one column on mobile, two on wider screens.
- Nothing wider than the viewport down to 320px.
- Visible `:focus-visible` outlines, a skip-to-content link and `scroll-margin-top` so headings are not hidden by the header.

## Verification (manual)
- Open `index.html` directly from disk and check that every nav link and "Book a room" reaches its section.
- Fill in the form, then submit by click and by Enter: the note appears, the values remain, and the URL does not change.
- Check widths of about 320, 768 and 1280px for horizontal scrolling.
- Tab through the page, reload with JavaScript disabled and check the console for errors.
- Run what is possible with a headless browser if one is installed, and report which checks are left to do by hand.
