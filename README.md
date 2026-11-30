# NeoSakhi AI
Educational hackathon prototype. No API keys or dependencies. Not clinically validated; do not use for triage or diagnosis.

## Run
`docker compose up --build` then open http://localhost:3000. Alternatively install Node 22 and run `npm start`. Run `npm test` for basic safety regression checks.

## Design
Plain HTML/CSS/JavaScript and Node HTTP server, chosen to avoid dependency installation. Browser speech recognition (where available) and speech synthesis; browser providers may process audio remotely. No application audio storage. Text and topic buttons work without speech support. Recognition may require HTTPS or localhost and internet access. Regional accents, mixed-language speech and voices are not validated. Rule-based matching is limited, may miss danger signs or over-escalate, and is not clinical triage. No LLM or Wispr integration is implemented. Clinical review and native-language review are required before real use.

## Demo
Select English, Telugu or Hindi. Choose a topic or speak/type a question. Try `baby fever undi` for a precautionary referral. Unknown questions direct users to professional care. Sources for future clinical review: WHO newborn health and India's National Health Mission (links in app).

## Submission
Review hackathon AI-assistance rules. Understand, revise and test your own code; do not misrepresent authorship. Create a public GitHub repository and upload these files. Test Docker on your machine before submitting.
