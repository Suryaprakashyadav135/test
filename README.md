# IEEE Cyber Quest — Break the Web (3-layer demo)

This is a **front-end proof of concept** for an IEEE EXECom presentation.

## Run it locally
1. Extract the ZIP.
2. Open `index.html` in a browser.
3. Set a team name.
4. Solve the three layers in order.

A local static server is optional. For example, from this folder run `python -m http.server 8000` and open `http://localhost:8000`.

## Demo flags (organizer answer key)
- Layer 1: `IEEE{SOURCE_SCOUT}` — HTML comment at the bottom of `index.html`.
- Layer 2: `IEEE{FOLLOW_THE_PATH}` — follow the `robots.txt` clue to `evidence/field-note.txt`.
- Layer 3: `IEEE{CORE_DETECTIVE}` — decode the Base64 transmission in the field note.

## Publish online for a demonstration
GitHub Pages can publish this static HTML/CSS/JavaScript project from a public repository:
1. Create a public GitHub repository, e.g. `ieee-cyber-quest-demo`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the Pages URL to appear in Settings → Pages.

GitHub Pages is static hosting. This demo stores progress in the visitor's browser (`localStorage`); it does not provide real accounts, shared team state, secure flag validation, or a central leaderboard.

## Important limitations
- This is intentionally a **demonstration only**. The answers are present in client-side files and can be inspected.
- Different computers do not share progress. Clearing browser storage resets progress.
- Do not use this prototype to declare official winners or run a high-stakes competition.
- For the real event (up to 50 participants), use a server-side competition engine such as CTFd or a backend with central team accounts, server-side flag checking, rate limits, and persistent storage.
- Keep all challenge targets fictional and controlled. Do not ask participants to attack real websites, college systems, or other teams.
