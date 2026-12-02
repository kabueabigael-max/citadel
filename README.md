# CITADEL — Your people. Your place. Your era.

A responsive multi-page student campus information and engagement portal prototype for ACS 355.

## Pages
- `index.html` — Home
- `about.html` — About Citadel
- `services.html` — Student services/resources
- `updates.html` — Sample campus updates
- `events.html` — Sample events and clubs
- `contact.html` — Contact form with client-side validation

## Technology
HTML5, CSS3 and vanilla JavaScript (ES6+). This version is designed for GitHub Pages, which serves static files and does not execute PHP or MySQL.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension. No build step is required.

## Publish with GitHub Pages
1. Create a GitHub repository (for example `citadel-campus-portal`).
2. Upload the contents of this folder to the repository root (not the containing CITADEL folder).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for the Pages deployment and open the published URL.

## Before public launch
- Replace sample event and update content with approved, verified information.
- Update Instagram and YouTube links to the actual project/student-community profiles.
- The contact form currently validates entries in the browser only. It does not send or store messages. To enable delivery, connect a form service (for example Formspree) and configure its endpoint in `contact.html`; then update the success message in `js/main.js` and test a real submission.
- If using an external form service, review its privacy terms and add an appropriate privacy notice.
- Check all pages on mobile, tablet and desktop.

## Suggested team workflow
Use one shared GitHub repository. Assign each member a page or responsibility, ask them to work in separate branches, and review changes before merging into `main`. Avoid editing the same files simultaneously. Do not commit passwords, private keys or personal student data.

## Academic integrity and presentation
This is a starter implementation. Every team member should read, test, customize and understand the code. Be transparent about sample content and any third-party services used.
