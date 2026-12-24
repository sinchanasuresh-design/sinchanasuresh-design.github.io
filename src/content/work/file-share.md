---
# The card on the home page and this page's search/share details.
order: 1
number: "01"
label: "Co-flagship"
colour: fs
cardTitle: "File Share: three upload flows, one place to move a file"
summary: "A risk platform for banks had split one daily job across three upload patterns and two screens. I was the only designer, with no access to users."
meta:
  - ["Role", "Sole designer"]
  - ["Domain", "Risk & compliance"]
  - ["Status", "Live"]
thumbnailTemplate: thumb-file-share
pageTitle: "File Share"
description: "Case study: merging three upload flows into one place for a risk and compliance portal that banks use every day. Sole designer, no access to users."
---
<article class="view active" data-view="work-file-share" data-title="File Share" id="v-fs">
  <div class="wrap cs-head"><div class="band">
    <div class="back"><button class="arrow-link" data-go="home"><span aria-hidden="true">←</span> All work</button></div>
    <div class="cs-title">
      <div style="display:flex;flex-direction:column;gap:22px">
        <span class="eyebrow mono">Case study 01 · Risk &amp; compliance · 6 min read</span>
        <h1 class="h1">Three upload flows, one place to move a file.</h1>
      </div>
      <p class="lead">How I merged a new file-sharing module into a portal that banks already used every day, with no users to talk to and a wrong first assumption.</p>
    </div>
    <dl class="meta-grid">
      <div><dt class="mono">Role</dt><dd>Sole designer</dd></div>
      <div><dt class="mono">Users</dt><dd>Bank staff, internal analysts</dd></div>
      <div><dt class="mono">Platform</dt><dd>Web app, multi-tenant</dd></div>
      <div><dt class="mono">Outcome</dt><dd>Approved, now live</dd></div>
    </dl>
    <p class="nda"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Personal reinterpretation. The client, its customers and all data are replaced with invented names. Every screen on this page is a rebuild, not the client's interface.</span></p>
  </div></div>
  <div class="wrap cs-body">
    <nav class="toc" aria-label="On this page"></nav>
    <div>
      <dl class="tldr" aria-label="Summary"><div><dt class="mono">Problem</dt><dd>Bank users moved files through three different upload flows across two screens, in a portal they use every day.</dd></div><div><dt class="mono">My role</dt><dd>Sole product designer: information architecture, interaction design, prototyping and handoff. I worked with the client on requirements and design reviews, and handed approved designs to our developers.</dd></div><div><dt class="mono">Approach</dt><dd>Kept the sequence users already knew, moved it into one File Share space, and let a product selector reshape the form for six products.</dd></div><div><dt class="mono">Outcome</dt><dd>Approved, built and now live: one table for requests and reports, a real navigation shell, and role-aware views.</dd></div></dl>
      <section class="cs-sec" data-toc="Context">
        <div class="sec-label"><span class="mono">01</span><span class="mono" style="color:var(--ink-3)">Context</span></div>
        <h2 class="h2">A screening business runs on files moving both ways.</h2>
        <div class="prose">
          <p>The client is a US risk and compliance intelligence provider. Its customers are banks and payment processors, who send in lists of merchants to be screened. The platform runs checks across several products and sends reports back.</p>
          <p>So files move constantly in two directions. <strong>Requests</strong> are what customers send in. <strong>Reports</strong> are what the platform returns. Two groups touch them and never meet: client users at the bank, and analysts inside the platform.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="The problem">
        <div class="sec-label"><span class="mono">02</span><span class="mono" style="color:var(--ink-3)">The problem</span></div>
        <h2 class="h2">One job, split across three patterns and two places.</h2>
        <div class="prose"><p>Moving a file and finding a file is one job. The existing portal had three different upload experiences for it, each with its own fields, plus separate views for requests and reports.</p></div>
        <figure class="fig">
          <div class="three-forms">
            <div><span class="mono" style="color:var(--ink-3)">Upload a report</span><ul><li>Name</li><li>Organisation</li><li>Report type</li><li>Project</li><li>Associated request</li><li>Delivery date</li><li>Dropzone</li></ul></div>
            <div><span class="mono" style="color:var(--ink-3)">Upload a request</span><ul><li>Name</li><li>Request type</li><li>Project</li><li>Processing notes</li><li>Dropzone</li></ul></div>
            <div style="border-color:var(--accent)"><span class="mono" style="color:var(--accent-ink)">Upload merchant data</span><ol><li>1 · Select group</li><li>2 · Add / Remove / Replace</li><li>3 · Select file</li><li>Upload history</li></ol></div>
          </div>
          <figcaption><span class="mono">Before</span>Three forms for one job. The third, a three-step flow, is the one I kept.</figcaption>
        </figure>
        <div class="prose">
          <p>The rest of the portal showed the same strain. A table of tens of thousands of entries was paged 15 at a time, with no way to jump to a page. Notifications behaved like a system log: one upload created dozens of rows. Row actions were unlabelled icons, and there was no persistent navigation or signed-in identity.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="Constraints">
        <div class="sec-label"><span class="mono">03</span><span class="mono" style="color:var(--ink-3)">Constraints</span></div>
        <h2 class="h2">Sole designer, new domain, no direct access to users.</h2>
        <div class="prose">
          <p>I was the only designer on the project and new to risk and compliance. The end users sat behind a client relationship and an NDA, so I worked from three sources: screenshots of the existing system, the acceptance criteria, and daily design reviews with the client's product owner and product manager.</p>
        </div>
        <h3 class="h3" style="margin:40px 0 14px">The assumption I had to correct</h3>
        <div class="prose">
          <p>From the tickets, I first modelled a single upload form with a file-type dropdown. The real model is a form that reconfigures for each product, and there are six products.</p>
        </div>
        <figure class="fig">
          <div class="panel scroll-x" tabindex="0" role="region" aria-label="Scrollable table">
            <table class="tbl" style="min-width:560px">
              <thead><tr><th>Product</th><th>What the upload form must collect</th></tr></thead>
              <tbody>
                <tr><td>Merchant screening</td><td>Merchant group → Add / Remove / Replace → file</td></tr>
                <tr><td>Reputation monitoring</td><td>Scan type. Add / Remove / Replace appears only if ongoing monitoring is chosen</td></tr>
                <tr><td>Change detection</td><td>File type assigned automatically</td></tr>
                <tr><td>Brand detection</td><td>File type assigned automatically</td></tr>
                <tr><td>MCC verification</td><td>File type assigned automatically</td></tr>
                <tr><td>Other</td><td>Free-text file type, and notes become mandatory</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption><span class="mono">The model</span>Six products, six form shapes, one interface. Product names generalised.</figcaption>
        </figure>
        <div class="prose">
          <p>I rebuilt the model before going back to the interface. The lesson I now apply: when someone else's business rules define the shape of a form, understand the data model first, then design the screens.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="Decisions">
        <div class="sec-label"><span class="mono">04</span><span class="mono" style="color:var(--ink-3)">The decisions</span></div>
        <h2 class="h2">Change where it lives, not how it works.</h2>
        <div class="prose"><p>The core decision was how to consolidate the three upload experiences. I evaluated three options:</p></div>
        <figure class="fig">
          <div class="options">
            <div class="opt"><span class="mono" style="color:var(--ink-3)">Option A</span><h3 class="h4">Design one new pattern from scratch</h3><dl><div><dt class="mono">Gives</dt><dd>The cleanest result, one consistent model.</dd></div><div><dt class="mono">Costs</dt><dd>Every existing user relearns a task they do daily.</dd></div></dl></div>
            <div class="opt"><span class="mono" style="color:var(--ink-3)">Option B</span><h3 class="h4">Keep three separate upload screens</h3><dl><div><dt class="mono">Gives</dt><dd>No relearning at all.</dd></div><div><dt class="mono">Costs</dt><dd>The fragmentation stays. Nothing is solved.</dd></div></dl></div>
            <div class="opt chosen"><span class="flag mono">Chosen</span><span class="mono" style="color:var(--accent-ink)">Option C</span><h3 class="h4">Keep the three steps, move them, let Product drive them</h3><dl><div><dt class="mono">Gives</dt><dd>Familiar steps in one place, adapting per product.</dd></div><div><dt class="mono">Costs</dt><dd>A conditional form is harder to build and test.</dd></div></dl></div>
          </div>
        </figure>
        <div class="prose">
          <p>When new functionality is merged into a portal with daily users, changing where something lives costs them far less than changing how it works. Their hands already knew group, then action, then file. So I kept that, moved it into File Share, and put a Product selector on top that decides what each step contains. You can try it at the top of the <button class="link" data-go="home" style="background:none;border:0;padding:0;cursor:pointer">home page</button>.</p>
          <p>The other decisions followed from treating requests and reports as one object that differs only in direction:</p>
        </div>
        <figure class="fig">
          <div class="panel">
            <div class="tool-row">
              <div class="seg" id="rtSeg" role="group" aria-label="Table"><button aria-pressed="true">Requests</button><button aria-pressed="false">Reports</button></div>
              <div style="display:flex;align-items:center;gap:10px"><span class="caption">Viewing as</span><div class="seg" id="roleSeg" role="group" aria-label="Role"><button aria-pressed="true">Client</button><button aria-pressed="false">Analyst</button></div></div>
            </div>
            <div class="scroll-x" tabindex="0" role="region" aria-label="Requests table (scrolls sideways)">
              <table class="tbl" id="fsTable" style="min-width:640px">
                <thead><tr><th>File</th><th>Product</th><th class="col-org">Organisation</th><th>Uploaded</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody></tbody>
              </table>
            </div>
            <div class="tbl-foot">
              <span id="countLabel" class="tnum"></span>
              <div class="pager">
                <button id="pgPrev" aria-label="Previous page">‹</button>
                <label for="pgInput" class="caption">Page</label>
                <input id="pgInput" class="tnum" inputmode="numeric" value="1" aria-label="Page number">
                <span class="tnum" id="pgTotal"></span>
                <button id="pgNext" aria-label="Next page">›</button>
                <label for="pgRows" class="caption" style="margin-left:6px">Rows</label>
                <select id="pgRows"><option>15</option><option>50</option><option>100</option></select>
              </div>
            </div>
          </div>
          <figcaption><span class="mono">Rebuild</span>Toggle the table and the role. Analysts get an Organisation column and a notify action; clients don't. Type any page number. The result count is the one I originally dropped (see item 03 below), put back.</figcaption>
        </figure>
        <div class="prose">
          <ul>
            <li><strong>One table with a segmented toggle</strong> for requests and reports, since they are the same object travelling in opposite directions.</li>
            <li><strong>Upload and result on one page.</strong> The file you just sent appears in the table below it. The old system made you upload on one screen and check somewhere else.</li>
            <li><strong>A real navigation shell.</strong> A top bar, sections as peers, File Share as a first-class destination, and the signed-in user always visible. In a multi-tenant product where what you see depends on your organisation, “who am I signed in as” is not optional.</li>
            <li><strong>Pagination you can type into.</strong> Page number, rows per page, previous and next, instead of a strip of page numbers that ran past a thousand.</li>
            <li><strong>Role-aware columns.</strong> One layout, with columns and actions that vary by who is looking.</li>
          </ul>
        </div>
        <figure class="fig">
          <div class="compare">
            <div><span class="mono badge-before">Before</span><div class="before-pager"><span>Previous</span><span class="cur">1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>…</span><span>1,334</span><span>Next</span></div><p class="small muted" style="margin:0">On page 400, there is no route back to page 400.</p></div>
            <div><span class="mono badge-after">After</span><div class="before-pager"><span>‹</span><span>Page</span><span style="border-color:var(--accent);color:var(--ink)">400</span><span>of 1,334</span><span>›</span><span>Rows 15</span></div><p class="small muted" style="margin:0">Any page is one typed number away.</p></div>
          </div>
        </figure>
      </section>
      <section class="cs-sec" data-toc="Outcome">
        <div class="sec-label"><span class="mono">05</span><span class="mono" style="color:var(--ink-3)">Outcome</span></div>
        <h2 class="h2">Approved, built and live.</h2>
        <div class="prose">
          <p>The redesign was approved, handed to our developers, and is now live. After walking through the final prototype, the client said the flow “looks smooth now.” Before handoff, three colleagues completed the main flow from a shared prototype link as an informal walkthrough.</p>
          <p>There was no analytics baseline, so I can't claim a measured improvement. Next time I would measure the current flow before replacing it, for example time to upload and error rates, so the result can be compared.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="What I'd change">
        <div class="sec-label"><span class="mono">06</span><span class="mono" style="color:var(--ink-3)">What I'd change</span></div>
        <h2 class="h2">What a self-review of the handoff found.</h2>
        <div class="prose"><p>With no design review on the project, I audited the handed-off screens myself. These are the four issues I would fix first:</p></div>
        <ol class="crit" style="margin-top:28px">
          <li><div><b>I dropped the result count</b><p>The old system said “showing 1 to 15 of 20,000”. Mine showed nothing. In a table that size the count is how you know a filter did anything. A regression I introduced.</p></div><span class="k">Regression</span></li>
          <li class="worst"><div><b>Delete confirmation says “this report”</b><p>Singular, with several rows selected, no count and no filename, for an action that also removes the file from storage and can't be undone. The most serious item here.</p></div><span class="k">Destructive</span></li>
          <li><div><b>The delete rule is invisible</b><p>You can only delete your own uploads, within two hours. That rule appears nowhere in the interface.</p></div><span class="k">Hidden rule</span></li>
          <li><div><b>Icon-only row actions</b><p>Download, bin and envelope with no labels and no accessible names. An envelope meaning “notify the client” is a guess.</p></div><span class="k">Accessibility</span></li>
        </ol>
        <div class="prose" style="margin-top:20px"><p>Smaller fixes on the same list: page titles and buttons that ignore the active tab, two different controls both labelled “Product”, and missing empty states and filter chips.</p></div>
      </section>
      <button class="next" data-go="work-bandwidth-auction"><span class="mono" style="color:var(--ink-3)">Next case study</span><span class="h1" style="display:block;margin-top:12px">Bandwidth auction <span class="ar" aria-hidden="true">→</span></span></button>
    </div>
  </div>
</article>
