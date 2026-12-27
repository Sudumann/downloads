/*
  SUDUMANN site settings.

  Download counts and reviews need a small online database, because GitHub Pages can only serve
  files. This site uses Firebase Firestore (free Spark plan) from the browser — no server to run.

  Until projectId and apiKey are filled in, the counters and review form stay switched off and
  the rest of the site works normally. Setup steps are in README.md ("Download counts and reviews").
*/
window.SUDUMANN_CONFIG = {
  firebase: {
    projectId: '',   // e.g. 'sudumann-downloads'
    apiKey: ''       // Firebase console → Project settings → General → Web API key
  }
};
