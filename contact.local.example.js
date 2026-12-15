// PRIVATE CONTACT — for the handout PDF only.
//
// 1. Copy this file to `contact.local.js` in the same folder.
// 2. Put your real email / phone below.
// 3. Render the private PDF (from the `site/` folder) — NOTE the "#private" on the URL,
//    which is what tells the page to include your details:
//
//    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
//      --headless=new --no-pdf-header-footer --print-to-pdf=cv-private.pdf \
//      "file://$PWD/cv.html#private"
//
// Without "#private", the page NEVER injects contact details — so the public cv.pdf
// (built from file://.../cv.html with no hash) is always clean. `contact.local.js` and
// `cv-private.pdf` are gitignored and never deploy. Hand `cv-private.pdf` to people directly.

window.CONTACT = {
  email: "you@example.com",
  phone: "+44 7000 000000"
};
