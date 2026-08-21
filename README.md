# Homepage — Corrections Vol. 3

The `site` directory contains the website and the PHP mail handler.

This patch is intended to be applied **after Corrections Vol. 2**.

## Changes in Corrections Vol. 3

- Slightly increased the smaller text sizes.
- The “Manfred Sorgo” heading now stays on one line whenever the available browser width allows it.
- Added a 2 px bottom edge below the sticky top image in the current page background color.
- Adjusted the heading green toward a warmer, slightly more yellow landscape green (`#356b2f`) for evaluation.
- In dark mode, primary text is now very light grey (`#eeeeee`) and muted text is light grey (`#dddddd`) instead of pure white.

## Structure

```text
site/
├── index.html
├── styles.css
├── app.js
├── sendmail.php
├── top_1000.jpg
├── top_2000.jpg
├── logo_alcatel.svg
├── logo_siemens.svg
├── logo_deutsche_boerse_group.svg
├── logo_thales.svg
└── logo_deutsche_bahn.svg
```

The two `top_*.jpg` files are expected to already exist in `site/`, as specified in Corrections Vol. 2. They are referenced by this patch but are not included in the patch itself.

## Contact form

The contact form requires:

- a name,
- a message,
- and at least a phone number or an email address.

Telephone numbers may start with an optional `+` and must otherwise consist of digit groups separated by single spaces, for example `+49 30 568 44 353`.

Email addresses are checked for a valid basic email format.

`site/sendmail.php` sends contact-form messages to `web@sorgo.de`.

The web server must support PHP and have a working mail configuration for the contact form to send messages.

## Content update

- Contact-form email recipient: `web@sorgo.de`.
- Added `site/icon.svg` as the website icon.
- Replaced the placeholder consulting copy with the supplied German content and an English translation.
- Added logo tiles for GitHub Copilot, ChatGPT and Claude AI below the consulting text.
- Added a GitHub profile tile linking to `https://github.com/sorgom`.
- The new SVG files are expected directly in `site/`, consistent with the flattened asset structure.
