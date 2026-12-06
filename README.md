# Shujait Hussain — Python Developer Portfolio

Responsive static portfolio with a dedicated academic FYP case-study page.

## Pages
- `index.html` — profile, skills, Web Development with Integration, featured project and contact.
- `fyp-project.html` — detailed FYP overview, objectives, workflow, stack, screenshot placeholders and repository status.
- `style.css`, `script.js` — shared styles and navigation/year interactions.

## Run locally
Open `index.html` in a browser or use VS Code Live Server. The portfolio is static and does not require Python, FastAPI or MySQL to run.

## Before publishing
1. Replace `YOUR_EMAIL@example.com` with your real email.
2. Replace placeholder GitHub, LinkedIn and Fiverr links (`href="#"`) with real URLs, or remove unused links.
3. Add your actual screenshots in an `assets` folder and replace the four screenshot placeholder panels in `fyp-project.html`. Suggested filenames are shown on that page.
4. Verify each technical feature against the actual project before publishing.
5. A public GitHub repository and live demo are not currently linked.

## Accuracy
The FYP is described as an academic integration project using an existing Mistral LLM through a Python/LangChain workflow. It does not claim that the foundation model was trained by the student. MySQL is listed as the selected database; describe actual tables and persisted data only if implemented.

## Profile photo
The homepage uses `assets/shujait-hussain-profile.webp` for the profile portrait. Keep this asset in the same relative location when uploading the website.

The homepage hero now uses the full workstation photograph in `assets/shujait-hussain-profile.webp`; the previous code illustration and separate portrait frame have been replaced.

## Contact email
The contact section displays `Shujaithussain417@gmail.com` as a clickable `mailto:` link. The Send Email button opens the visitor's default email application with a project-enquiry subject. This depends on the visitor having an email app or mail handler configured.

## Circular profile design
The homepage profile photo is displayed in a circular crop with three compact RGB gradient rings (cyan, blue, violet, magenta and warm highlights). Keep the `assets` folder with the website files.


## Gmail contact button
The visible email address remains a clickable email link. The **Send Email** button opens Gmail's compose page in a new browser tab, addressed to `Shujaithussain417@gmail.com` with a project-enquiry subject. The visitor must be signed in to Gmail to send from their account. If Gmail is unavailable, they can still use the email address link with their configured mail application.


## Contact button behavior
The email address `Shujaithussain417@gmail.com` is displayed as plain text (not a hyperlink). The **Send Email** control is a semantic HTML button with a JavaScript click handler. Clicking it navigates to Gmail Compose with the recipient prefilled; visitors can enter their own subject and message. Visitors need to be signed in to Gmail. The Gmail web compose URL works in desktop and mobile browsers; opening the Gmail app depends on the visitor's device/app link settings.
