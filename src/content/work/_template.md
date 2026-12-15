---
# CASE STUDY TEMPLATE (files starting with "_" are not published)
# 1. Copy this file in the same folder, named after the project: new-app.md → /work/new-app/
# 2. Fill in the card details below. `npm run build` tells you if anything is missing.
# 3. In the page below, replace every "work-NEW" with "work-new-app" (the file name with "work-" in front).
# 4. Keep the page as HTML with NO empty lines (an empty line would turn the rest into plain text).
# 5. Each <section class="cs-sec" data-toc="..."> becomes an item in "On this page".
# 6. Screenshots go in public/assets/images/projects/<project>/ → src="/assets/images/projects/<project>/<file>.webp"
# 7. Own colour: add to src/styles/tokens.css
#    [data-view="work-NEW"]{--pc:#HEX;--pc-on:#FFF;--pc-wash:#LIGHTHEX;--pc-ink:#DARKHEX}
order: 5
number: "05"
label: "Self-initiated"
colour: hm
cardTitle: "Project name: one line on what it is"
summary: "Two sentences for the card on the home page."
meta:
  - ["Role", "Your role"]
  - ["Domain", "The domain"]
  - ["Timeline", "How long"]
thumbnails:
  - "/assets/images/projects/new-app/screen-1.webp"
  - "/assets/images/projects/new-app/screen-2.webp"
pageTitle: "Project name"
description: "One or two sentences about the project, shown in Google results and link previews."
---
<article class="view active"> blocks.
  2. Replace every "work-NEW" with your project's id (same id as in
     content/projects.js) and fill in the text.
  3. Each <section class="cs-sec" data-toc="..."> becomes an item in the
     "On this page" menu automatically. Add or remove sections freely.
  4. To give the page its own colour, add a line to assets/css/tokens.css:
     [data-view="work-NEW"]{--pc:#HEX;--pc-on:#FFF;--pc-wash:#LIGHTHEX;--pc-ink:#DARKHEX}
-->
<!-- ------------------------------------------------------------------ -->
<article class="view" data-view="work-NEW" data-title="HobbyMe" id="v-hm">
  <div class="wrap cs-head"><div class="band">
    <div class="back"><button class="arrow-link" data-go="home"><span aria-hidden="true">←</span> All work</button></div>
    <div class="cs-title">
      <div style="display:flex;flex-direction:column;gap:22px">
        <span class="eyebrow mono">Case study 04 · Consumer learning</span>
        <h1 class="h1">Getting started is easy. Keeping going is the hard part.</h1>
      </div>
      <p class="lead">HobbyMe is a self-initiated app for people who want to pick up a hobby: find a course or a live workshop, book it, and stay motivated long enough to finish.</p>
    </div>
    <dl class="meta-grid">
      <div><dt class="mono">Role</dt><dd>Self-initiated, end to end</dd></div>
      <div><dt class="mono">Timeline</dt><dd>6-week sprint</dd></div>
      <div><dt class="mono">Methods</dt><dd>Research, JTBD, user flows</dd></div>
      <div><dt class="mono">Platform</dt><dd>Mobile, desktop, marketing</dd></div>
    </dl>
    <div class="showcase" aria-label="HobbyMe screens">
      <img src="/assets/images/projects/hobbyme/workshop.webp" alt="Workshop details with date, seats and booking" class="s2" loading="lazy">
      <img src="/assets/images/projects/hobbyme/home.webp" alt="HobbyMe home with search, free trial and popular courses" class="s3" loading="lazy">
      <img src="/assets/images/projects/hobbyme/achieve.webp" alt="Achievements with level, points and badges" class="s4" loading="lazy">
    </div>
  </div></div>
  <div class="wrap cs-body">
    <nav class="toc" aria-label="On this page"></nav>
    <div>
      <section class="cs-sec" data-toc="Context">
        <div class="sec-label"><span class="mono">01</span><span class="mono" style="color:var(--ink-3)">Context</span></div>
        <h2 class="h2">Courses, workshops and people, in one app.</h2>
        <div class="prose">
          <p>Learning a hobby usually means jumping between a video course, a local workshop and a group chat. HobbyMe brings these together: self-paced courses, online and offline workshops, and a community of people learning the same thing.</p>
          <p>I set myself a different brief from my day job. Instead of dense enterprise workflows, this was a consumer product where the experience has to feel inviting from the first screen.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="Process">
        <div class="sec-label"><span class="mono">02</span><span class="mono" style="color:var(--ink-3)">Process</span></div>
        <h2 class="h2">Six weeks, from research to high-fidelity.</h2>
        <ol class="steps5">
          <li><span class="mono">01</span><b>User research</b><span>Who wants to start a hobby, and what stops them.</span></li>
          <li><span class="mono">02</span><b>Jobs to be done</b><span>Mapping what people hire a hobby app to do.</span></li>
          <li><span class="mono">03</span><b>User flows</b><span>From first open to a booked workshop.</span></li>
          <li><span class="mono">04</span><b>Wireframes</b><span>Structure before style.</span></li>
          <li><span class="mono">05</span><b>High-fidelity</b><span>Mobile, desktop and marketing layouts.</span></li>
        </ol>
      </section>
      <section class="cs-sec" data-toc="Getting started">
        <div class="sec-label"><span class="mono">03</span><span class="mono" style="color:var(--ink-3)">Getting started</span></div>
        <h2 class="h2">Personal from the first screen.</h2>
        <div class="prose"><p>The walkthrough shows what the app offers, then asks people to choose an area of interest. Home then opens on courses that match it, instead of a generic catalogue.</p></div>
        <figure class="fig"><div class="shots-row three"><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/walk.webp" alt="Walkthrough: explore diverse courses" loading="lazy"></figure><span class="reel-cap">Walkthrough</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/interest.webp" alt="Select your area of interest" loading="lazy"></figure><span class="reel-cap">Pick an interest</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/home.webp" alt="Home with search, free trial and popular courses" loading="lazy"></figure><span class="reel-cap">Home</span></div></div>
          <figcaption><span class="mono">My design</span>Onboarding into a personalised home.</figcaption>
        </figure>
      </section>
      <section class="cs-sec" data-toc="Finding and booking">
        <div class="sec-label"><span class="mono">04</span><span class="mono" style="color:var(--ink-3)">Finding and booking</span></div>
        <h2 class="h2">Everything you need to decide, on one screen.</h2>
        <div class="prose"><p>A workshop page answers the questions people ask before they commit: online or offline, the date and duration, seats left, the rating, who's teaching and how many friends are going. Booking and saving for later sit side by side at the bottom.</p>
        <p>Paid plans lead with a one-week free trial, both on the home screen and on the subscription page, so trying a hobby doesn't start with a payment.</p></div>
        <figure class="fig"><div class="shots-row two"><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/workshop.webp" alt="Workshop details with date, seats, instructor and booking" loading="lazy"></figure><span class="reel-cap">Workshop details</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/premium.webp" alt="Subscription plans with a one-week free trial" loading="lazy"></figure><span class="reel-cap">Free trial first</span></div></div>
          <figcaption><span class="mono">My design</span>Deciding, then paying.</figcaption>
        </figure>
      </section>
      <section class="cs-sec" data-toc="Staying motivated">
        <div class="sec-label"><span class="mono">05</span><span class="mono" style="color:var(--ink-3)">Staying motivated</span></div>
        <h2 class="h2">Reasons to come back after the first class.</h2>
        <div class="prose">
          <ul>
            <li><strong>Community:</strong> a feed of what other learners are making, next to your own progress.</li>
            <li><strong>Achievements:</strong> levels, points per hobby and a weekly task count, with badges earned along the way.</li>
            <li><strong>Reminders:</strong> a day-by-day view of upcoming classes, with missed ones marked so they're easy to catch up on.</li>
            <li><strong>Certificates:</strong> a downloadable certificate when a course is finished.</li>
          </ul>
        </div>
        <figure class="fig"><div class="shots-row four"><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/community.webp" alt="Community feed" loading="lazy"></figure><span class="reel-cap">Community</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/achieve.webp" alt="Achievements with level, points and badges" loading="lazy"></figure><span class="reel-cap">Achievements</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/reminder.webp" alt="Reminder stack with upcoming and missed classes" loading="lazy"></figure><span class="reel-cap">Reminders</span></div><div class="shots-item"><figure class="pshot"><img src="/assets/images/projects/hobbyme/cert.webp" alt="Certificate of completion" loading="lazy"></figure><span class="reel-cap">Certificate</span></div></div>
          <figcaption><span class="mono">My design</span>The screens that keep people learning.</figcaption>
        </figure>
      </section>
      <button class="next" data-go="about"><span class="mono" style="color:var(--ink-3)">Next</span><span class="h1" style="display:block;margin-top:12px">About me <span class="ar" aria-hidden="true">→</span></span></button>
    </div>
  </div>
</article>
