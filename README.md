# Homepage — Corrections Vol. 2

The `site` directory contains the website and the PHP mail handler.

This patch is intended to be applied **after Corrections Vol. 1**.

## Changes in Corrections Vol. 2

- Flattened the website file structure: all SVG logo files now live directly in `site/`.
- Removed the manual dark/light theme switch.
- Light or dark mode now follows the browser / operating-system preference through `prefers-color-scheme`.
- Removed the circular `MS` link from the upper-left corner.
- The round button in the lower-right corner now explicitly scrolls the page to the absolute top.
- Updated telephone validation to the pattern `^\+?\d+(?: \d+)*$` in both JavaScript and PHP.
- Added a responsive image area at the very top of the page.
- The top image always fills the viewport width and remains at the top while the page is scrolled.
- The browser can choose between `top_1000.jpg` and `top_2000.jpg` according to the required display resolution.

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

`site/sendmail.php` still uses the email recipient from the original specification because no replacement recipient address has been provided.

The web server must support PHP and have a working mail configuration for the contact form to send messages.
