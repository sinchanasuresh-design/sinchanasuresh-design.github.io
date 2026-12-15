/* ============================================================
   SITE SETTINGS — switch features on or off here.
   ============================================================ */
export const config = {
  /** the "Hear it from me" AI voice guide */
  ENABLE_AI_VOICE: true,

  /** privacy-friendly visit counts with GoatCounter (free, no cookies).
      To turn on: make a free account at goatcounter.com, put your code below
      (e.g. "sinchana" for sinchana.goatcounter.com) and set this to true. */
  ENABLE_ANALYTICS: false,
  GOATCOUNTER_CODE: '',

  /** Résumé: leave '' to show "On request". To offer a download, upload the PDF
      to public/assets/files/ and put its address here, e.g. '/assets/files/Sinchana_S_Resume.pdf'.
      Anything in public/ is public — including a phone number inside the PDF. */
  RESUME_URL: '/assets/files/Sinchana_S_Resume.pdf',

  /** where the voice guide's pre-made audio lives (made by `npm run build:audio`) */
  AUDIO_BASE: '/audio/',

  /** reserved for a future "Ask anything" backend; empty = answers come from src/data/voice-answers.json */
  API_BASE_URL: ''
} as const;
