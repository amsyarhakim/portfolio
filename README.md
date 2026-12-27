# My portfolio website

| File or folder | What it is | Do I edit it? |
|---|---|---|
| data.js | Education, experience, projects, awards, certificates, skills, gallery | Yes, most updates |
| index.html | Introduction, About section and contact message | Sometimes |
| style.css | Colours and layout (colours are at the top) | Rarely |
| img/cert | Certificate images | Add new files here |
| img/photo | Photos | Add new files here |
| app.js, sizes.js | Make the page work | No |

## Before every change
Copy the whole folder and add the date to its name. If anything breaks, go back to the copy.

## Add a certificate
1. Cover your IC number, address and any QR code on the image.
2. Save it as a .jpg in img/cert, for example masc-2025.jpg.
3. In data.js, find CERTIFICATES. Copy one line, paste it at the top of the list and change it:

       { id: "masc-2025", year: 2025, cat: "Conference", org: "Organiser", title: "Certificate title", date: "Feb 2025" },

   cat is one of: Competition, Conference, Training, Leadership, Community.
4. Save with Ctrl + S and refresh the page in your browser.

## Add a photo
1. Save it as a .jpg in img/photo. Keep it under about 1 MB.
2. In data.js, find GALLERY and add:

       { id: "photo-name", album: "Event name", cat: "Campus", cap: "What the photo shows", date: "Jan 2027" },

   cat is one of: Competitions, Internship, Campus, International Mobility, Community.
   album is the event name. Photos with the same album name and year open together.
   To add to an existing album, copy its name exactly. The first photo listed is the cover.
   Put new photos at the top. The year at the end of the date puts the photo in the right year group.

## Update a project
In data.js, find PROJECTS, then the project title. Change the words inside the quote marks.

## If something goes wrong
| What you see | Likely cause | What to do |
|---|---|---|
| Most sections are empty | A missing comma, quote mark or bracket in data.js | Press Ctrl + Z until it works, then save. In VS Code, a red underline shows where the mistake is |
| A picture does not show | The name in data.js and the file name differ | Match them exactly: small letters, no spaces, .jpg |
| My change does not show | File not saved, or an old copy in the browser | Ctrl + S, then Ctrl + F5 |
| The apostrophe breaks the text | A " was typed inside "quote marks" | Use an apostrophe instead of a double quote mark |

## Never put online
IC number, home address, bank details, passwords, or confidential project files.
