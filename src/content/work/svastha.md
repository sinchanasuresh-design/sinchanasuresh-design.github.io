---
# The card on the home page and this page's search/share details.
order: 3
number: "03"
label: "Self-initiated"
colour: sv
cardTitle: "Svastha: health records for people who don't hold the phone"
summary: "Field research in rural Karnataka showed that many people weren't using the app themselves. A community health worker was using it for them."
meta:
  - ["Role", "Solo, end to end"]
  - ["Domain", "Health, access"]
  - ["Platform", "Mobile"]
thumbnails:
  - "/assets/images/projects/svastha/home-asha-flat.webp"
  - "/assets/images/projects/svastha/qr-flat.webp"
pageTitle: "Svastha"
description: "Case study: a privacy-first health records app shaped by time with ASHA health workers and clinic visitors in rural Karnataka."
---
<article class="view active" data-view="work-svastha" data-title="Svastha" id="v-sv">
  <div class="wrap cs-head"><div class="band">
    <div class="back"><button class="arrow-link" data-go="home"><span aria-hidden="true">←</span> All work</button></div>
    <div class="cs-title">
      <div style="display:flex;flex-direction:column;gap:22px">
        <span class="eyebrow mono">Case study 03 · Health &amp; accessibility · 4 min read</span>
        <h1 class="h1">The person holding the phone isn't always the patient.</h1>
      </div>
      <p class="lead">Svastha is a privacy-first health records app for managing chronic conditions and family health data. It is a self-initiated concept, not a released app. The research behind it is real: I went to rural Karnataka to see who would actually use it.</p>
    </div>
    <dl class="meta-grid">
      <div><dt class="mono">Role</dt><dd>Self-initiated concept, end to end</dd></div>
      <div><dt class="mono">Research</dt><dd>Contextual inquiry</dd></div>
      <div><dt class="mono">Platform</dt><dd>Mobile, Material 3</dd></div>
      <div><dt class="mono">Accessibility</dt><dd>WCAG 2.1 AA checks</dd></div>
    </dl>
    <div class="showcase" aria-label="Svastha screens">
      <img src="/assets/images/projects/svastha/qr.webp" alt="Digital health card QR code to show at hospitals" class="s2" loading="lazy" width="640" height="1337" decoding="async">
      <img src="/assets/images/projects/svastha/home.webp" alt="Svastha home with health vitals and upcoming appointment" class="s3" loading="lazy" width="640" height="1337" decoding="async">
      <img src="/assets/images/projects/svastha/meds.webp" alt="Medication tracking and reminders" class="s4" loading="lazy" width="640" height="1337" decoding="async">
    </div>
  </div></div>
  <div class="wrap cs-body">
    <nav class="toc" aria-label="On this page"></nav>
    <div>
      <dl class="tldr" aria-label="Summary"><div><dt class="mono">Problem</dt><dd>People with chronic conditions keep years of health records, and in rural areas many rely on someone else to use the phone.</dd></div><div><dt class="mono">My role</dt><dd>Self-initiated concept, end to end: field research, information architecture, interaction design, design system and accessibility checks.</dd></div><div><dt class="mono">Approach</dt><dd>Contextual inquiry over four or five visits with ASHA workers near Ramanagara, then designing for assisted use: who entered data, consent, privacy and emergency access.</dd></div><div><dt class="mono">Outcome</dt><dd>A complete concept (not released) and a dual-mode design system. Next: test the assisted-use flows with the health worker and the patient together.</dd></div></dl>
      <section class="cs-sec" data-toc="Context">
        <div class="sec-label"><span class="mono">01</span><span class="mono" style="color:var(--ink-3)">Context</span></div>
        <h2 class="h2">Chronic illness means records that last years.</h2>
        <div class="prose">
          <p>People managing a long-term condition collect prescriptions, test results and visit notes for years, often for several family members at once. Svastha is designed to keep those records in one place, privately, and to work offline where connectivity is unreliable.</p>
          <p>I wanted it to work for the people who need it most, not only for confident smartphone users in cities, so research came before design.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="Research">
        <div class="sec-label"><span class="mono">02</span><span class="mono" style="color:var(--ink-3)">Research</span></div>
        <h2 class="h2">Contextual inquiry with ASHA workers and clinic visitors.</h2>
        <div class="prose">
          <p>Over four or five visits to a village near Ramanagara in Karnataka, I spent time with four or five ASHA community health workers and with people visiting rural clinics, watching how health information actually moves between patients, families, workers and clinics.</p>
        </div>
        <blockquote class="pull">Many people weren't using the app themselves. A health worker was using it on their behalf.</blockquote>
        <div class="prose">
          <p>The person operating the screen and the person the data belongs to are often two different people. Assisted digital use is barely covered in the design literature I'd learned from, and it changes several of the hardest parts of a health product.</p>
        </div>
        <figure class="fig">
          <div class="finding">
            <div class="finding-shot"><figure class="pshot "><img src="/assets/images/projects/svastha/home-asha.webp" alt="Svastha home screen showing readings updated by an ASHA worker and the last check at a primary health centre" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="hand finding-note">the finding, right on the home screen</span></div>
            <div class="finding-copy">
              <span class="mono" style="color:var(--pc-ink)">How it shows up in the app</span>
              <dl class="mode-list">
                <div><dt class="mono">Last checked</dt><dd>The home screen says where and by whom the person was last seen: a primary health centre, and the doctor's name.</dd></div>
                <div><dt class="mono">Who updated it</dt><dd>A banner says the readings were recorded by an ASHA worker during a community visit, not by the patient.</dd></div>
                <div><dt class="mono">Fix it later</dt><dd>Any vital card can be opened to see the details or update it, so a wrong entry isn't final.</dd></div>
              </dl>
            </div>
          </div>
          <figcaption><span class="mono">My design</span>Health vitals on the home screen, as entered during an ASHA worker's visit.</figcaption>
        </figure>
        <figure class="fig">
          <div class="shift">
            <div><figure class="pshot mini-shot"><img src="/assets/images/projects/svastha/consent.webp" alt="Share with consent dialog: choose records, recipient and access duration" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="mono" style="color:var(--accent-ink)">Consent</span><h3 class="h4">Who agrees, and how?</h3><p class="q" style="margin:0">If a worker taps “I agree”, whose agreement is it? Sharing in Svastha asks which records, with whom and for how long, and every permission can be revoked later.</p></div>
            <div><figure class="pshot mini-shot"><img src="/assets/images/projects/svastha/card.webp" alt="Digital health card with a QR code that refreshes and can be hidden" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="mono" style="color:var(--accent-ink)">Privacy</span><h3 class="h4">Who sees what?</h3><p class="q" style="margin:0">The helper needs enough access to help, and not more. The health card's QR code refreshes itself, can be hidden, and keeps a history of every scan.</p></div>
            <div><figure class="pshot mini-shot"><img src="/assets/images/projects/svastha/emergency.webp" alt="Emergency access with emergency contacts and critical health information" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="mono" style="color:var(--accent-ink)">Safety</span><h3 class="h4">Who can help in a hurry?</h3><p class="q" style="margin:0">The person who could spot a wrong entry may not be the one holding the phone. Emergency access puts contacts, blood type and critical information one tap away, and can be locked.</p></div>
          </div>
        </figure>
      </section>
      <section class="cs-sec" data-toc="Onboarding">
        <div class="sec-label"><span class="mono">03</span><span class="mono" style="color:var(--ink-3)">Onboarding</span></div>
        <h2 class="h2">Sign in with a phone number, then link a government health ID.</h2>
        <div class="prose">
          <p>Svastha connects to ABHA, India's Ayushman Bharat Health Account, so records from hospitals and labs can flow in instead of being typed by hand. Onboarding asks for very little: a mobile number, an OTP that fills itself from the SMS, and an ABHA ID. The app then fetches the person's details and asks them to confirm before linking.</p>
          <p>Every step has a waiting state and a success state, and linking can be skipped and done later.</p>
        </div>
        <figure class="fig"><div class="shots-row three"><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/svastha/on-otp.webp" alt="OTP auto-filled from SMS" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="reel-cap">1 · OTP fills itself</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/svastha/on-abha.webp" alt="Link ABHA or Health ID" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="reel-cap">2 · Link ABHA ID</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/svastha/on-linked.webp" alt="Details confirmed and linked" loading="lazy" width="640" height="1337" decoding="async"></figure><span class="reel-cap">3 · Confirm and link</span></div></div>
          <figcaption><span class="mono">My design</span>Three onboarding steps, from OTP to a linked health ID.</figcaption>
        </figure>
      </section>
      <section class="cs-sec" data-toc="Design system">
        <div class="sec-label"><span class="mono">04</span><span class="mono" style="color:var(--ink-3)">The design system</span></div>
        <h2 class="h2">One app, more than one way to read it.</h2>
        <div class="prose"><p>Svastha runs on a dual-mode design system: a standard mode, and an elderly-first accessibility mode with larger type, stronger contrast, fewer items per screen and plain-language status. Both modes share one component library in Figma, with full variant and state coverage. The architecture extends to a third mode for low digital literacy.</p></div>
        <figure class="fig">
          <div class="panel panel-pad">
            <div class="phones">
              <div class="phone" id="phone" aria-label="Svastha home screen preview">
                <div class="phone-screen">
                  <div class="notch" aria-hidden="true"></div>
                  <div><div class="ph-h">Good morning, Lakshmi</div><div class="ph-sub">2 things need you today</div></div>
                  <div class="ph-card"><div class="ph-ic" style="background:#F1E8FD;color:#7A2BD8"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="9" width="16" height="6" rx="3"/><path d="M12 9v6"/></svg></div><div><div class="ph-t">Metformin, 8:00</div><div class="ph-s">Taken · on time</div></div></div>
                  <div class="ph-card"><div class="ph-ic" style="background:#FDEBEC;color:#C8283A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v18M3 12h18"/></svg></div><div><div class="ph-t">Sugar test due</div><div class="ph-s">Due today · not done yet</div></div></div>
                  <div class="ph-card extra"><div class="ph-ic" style="background:#ECE8F8;color:#6553B5"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg></div><div><div class="ph-t">3 new records</div><div class="ph-s">From the clinic visit</div></div></div>
                  <div class="ph-card extra"><div class="ph-ic" style="background:#EDEBE5;color:#55524A"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4.5"/></svg></div><div><div class="ph-t">Family</div><div class="ph-s">Amma, Ravi</div></div></div>
                  <div class="ph-card elder-only" style="border-style:dashed"><div><div class="ph-t">Helped by Shanthi (ASHA)</div><div class="ph-s">She can see medicines and tests only</div></div></div>
                  <div class="ph-btn">Record sugar test</div>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:20px;max-width:440px">
                <div class="seg" id="modeSeg" role="group" aria-label="Display mode"><button aria-pressed="true">Standard</button><button aria-pressed="false">Elderly-first</button></div>
                <dl class="mode-list" id="modeList">
                  <div><dt class="mono">Type</dt><dd data-s="Compact, for scanning" data-e="Larger, for reading at arm's length">Compact, for scanning</dd></div>
                  <div><dt class="mono">Density</dt><dd data-s="Everything on the home screen" data-e="Only what needs doing today">Everything on the home screen</dd></div>
                  <div><dt class="mono">Contrast</dt><dd data-s="Soft surfaces, tinted icons" data-e="Strong outlines on white">Soft surfaces, tinted icons</dd></div>
                  <div><dt class="mono">Status</dt><dd data-s="Short labels" data-e="Plain sentences: “not done yet”">Short labels</dd></div>
                  <div><dt class="mono">Assisted use</dt><dd data-s="Hidden" data-e="Shows who is helping and what they can see">Hidden</dd></div>
                </dl>
                <p class="caption" style="margin:0">A simplified sketch of the two modes, redrawn for this page in Svastha's colours.</p>
              </div>
            </div>
          </div>
          <figcaption><span class="mono">Interactive</span>Switch modes to see the same screen re-laid for an older reader.</figcaption>
        </figure>
      </section>
      <section class="cs-sec" data-toc="The craft">
        <div class="sec-label"><span class="mono">05</span><span class="mono" style="color:var(--ink-3)">The craft</span></div>
        <h2 class="h2">Accessibility in an Indian context.</h2>
        <div class="prose">
          <ul>
            <li><strong>WCAG 2.1 AA checks</strong> with a Figma accessibility plugin, covering colour contrast and touch target sizes, plus plain-language status indicators.</li>
            <li><strong>Designed offline-access patterns and progressive disclosure,</strong> because low-end Android phones and patchy connectivity make performance an accessibility issue.</li>
            <li><strong>A physical health card with NFC,</strong> designed for people who don't carry a smartphone. Design only, not produced.</li>
          </ul>
          <p>Other things this opens up: Indic scripts across 22 official languages, and phones shared across a whole family.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="What's next">
        <div class="sec-label"><span class="mono">06</span><span class="mono" style="color:var(--ink-3)">What's next</span></div>
        <h2 class="h2">Design for two people at one screen.</h2>
        <div class="prose">
          <p>The most useful thing I found wasn't in the product at all. My next step is to design the assisted-use flows properly, so consent, access and corrections work when a health worker and a patient sit together at one phone, and to test them with both people present.</p>
        </div>
      </section>
      <button class="next" data-go="work-hobbyme"><span class="mono" style="color:var(--ink-3)">Next case study</span><span class="h1" style="display:block;margin-top:12px">HobbyMe <span class="ar" aria-hidden="true">→</span></span></button>
    </div>
  </div>
</article>
