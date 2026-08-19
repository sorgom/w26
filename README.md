# Homepage — Corrections Vol. 1

The `site` directory contains the static website and the PHP mail handler.

## Changes in Corrections Vol. 1

- Reduced the difference between large and small text sizes.
- Made the client tiles smaller with a light grey background.
- On smartphones, client tiles are displayed two per row.
- Light mode: white background, bottle-green headings, black body text.
- Dark mode: black background, bottle-green headings, white body text.
- Removed section numbers.
- Removed the “Get in touch” link.
- Updated the title section to “Manfred Sorgo / Design & Development”.
- Removed the introductory technical-design sentence.
- Changed the clients subtitle to “Selection”.
- Updated the legal notice to Manfred Sorgo and the specified address and fax number.
- Added the small heading “Contact form”.
- Replaced the “Back to top” text link with a circular graphical button containing an upward-pointing triangle.
- Updated phone-number validation to allow `+`, digits `0–9`, and spaces.

## Structure

```text
site/
├── index.html
├── styles.css
├── app.js
├── sendmail.php
└── assets/
    └── logos/
```

## Contact form

The contact form requires:

- a name,
- a message,
- and at least a phone number or an email address.

Phone numbers may contain `+`, digits `0–9`, and spaces. Email addresses are checked for a valid basic email format.

`site/sendmail.php` still uses the email recipient from the original specification because Corrections Vol. 1 did not provide a replacement address.

The web server must support PHP and have a working mail configuration for the contact form to send messages.
