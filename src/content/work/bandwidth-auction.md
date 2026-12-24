---
# The card on the home page and this page's search/share details.
order: 2
number: "02"
label: "Co-flagship"
colour: au
cardTitle: "Bandwidth auction: every bid visible before you commit"
summary: "A live auction system for admins and bidders. A composite bid is one rule that creates many binding bids, so I designed a confirm step that shows every bid before anyone commits."
meta:
  - ["Role", "Sole designer"]
  - ["Domain", "Auctions"]
  - ["Scope", "Admin + bidder"]
thumbnailTemplate: thumb-auction
pageTitle: "Bandwidth auction"
description: "Case study: a live admin and bidder system for auctioning bandwidth delivery windows, with a confirm step that shows every bid a composite rule creates before anyone commits."
---
<article class="view active" data-view="work-bandwidth-auction" data-title="Bandwidth auction" id="v-au">
  <div class="wrap cs-head"><div class="band">
    <div class="back"><button class="arrow-link" data-go="home"><span aria-hidden="true">←</span> All work</button></div>
    <div class="cs-title">
      <div style="display:flex;flex-direction:column;gap:22px">
        <span class="eyebrow mono">Case study 02 · Auctions · 5 min read</span>
        <h1 class="h1">Every bid visible before you commit.</h1>
      </div>
      <p class="lead">An admin and bidder system for auctioning bandwidth delivery windows, now live. The decision at its centre: show bidders every bid a composite rule creates before they confirm.</p>
    </div>
    <dl class="meta-grid">
      <div><dt class="mono">Role</dt><dd>Sole designer, full system</dd></div>
      <div><dt class="mono">Users</dt><dd>Auction admins, bidders</dd></div>
      <div><dt class="mono">Platform</dt><dd>Web app</dd></div>
      <div><dt class="mono">Outcome</dt><dd>Live</dd></div>
    </dl>
    <p class="nda"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Personal reinterpretation. Client names, bidders and figures are invented. Every screen here is a rebuild.</span></p>
  </div></div>
  <div class="wrap cs-body">
    <nav class="toc" aria-label="On this page"></nav>
    <div>
      <dl class="tldr" aria-label="Summary"><div><dt class="mono">Problem</dt><dd>A composite bid is one rule that creates many binding bids, and bids that overlap in time are hard to read in lists.</dd></div><div><dt class="mono">My role</dt><dd>Sole designer for the whole system, admin and bidder sides. I worked with the client on requirements and design reviews, and handed approved designs to our developers.</dd></div><div><dt class="mono">Approach</dt><dd>A confirm step that expands a composite rule into the real bids and their delivery times. For the admin dashboard, I proposed a live timeline of bids; the client chose a simpler card layout.</dd></div><div><dt class="mono">Outcome</dt><dd>Approved, built and now live, with the card dashboard.</dd></div></dl>
      <section class="cs-sec" data-toc="Context">
        <div class="sec-label"><span class="mono">01</span><span class="mono" style="color:var(--ink-3)">Context</span></div>
        <h2 class="h2">A bid is a time window, a payload and a price.</h2>
        <div class="prose">
          <p>The client's old platform auctioned radio spectrum: frequency blocks, eligibility points, activity rules. What I designed is a different product. It auctions <strong>bandwidth delivery windows</strong>. A bid says: deliver this many bits, inside this window of time, and I'll pay this much.</p>
          <p>I designed the whole system, both sides. Admins create and configure auctions, set available and minimum biddable bandwidth, and manage who can bid. Bidders watch live auctions, compose bids and track them.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="The problem">
        <div class="sec-label"><span class="mono">02</span><span class="mono" style="color:var(--ink-3)">The problem</span></div>
        <h2 class="h2">Bids that overlap in time are hard to see in a list.</h2>
        <div class="prose">
          <p>The old system described auction state in sentences in a sidebar: auction 4 is open, round 1 is closed, round 2 is delayed. It showed a bidder's most important and most easily misread numbers as three figures and a hatched bar.</p>
          <p>The spec for the new bidding page added a zoomable timeline, bids drawn across their delivery windows, selection synced between the timeline and the bid list, and composite bids that repeat on a schedule.</p>
        </div>
      </section>
      <section class="cs-sec" data-toc="Composite bids">
        <div class="sec-label"><span class="mono">03</span><span class="mono" style="color:var(--ink-3)">The decision I'd defend</span></div>
        <h2 class="h2">Show the bids a rule creates before anyone commits to them.</h2>
        <div class="prose">
          <p>A composite bid is a rule: start here, repeat every so many minutes, this many times. Each repeat becomes its own binding bid. Asking someone to confirm the rule is asking them to confirm something they haven't seen.</p>
          <p>So I added a confirm step that expands the rule into the actual sub-bids with their real delivery times. Choosing Composite in the compose form also reveals the extra fields, the same pick-a-type pattern as File Share in a second domain.</p>
        </div>
        <figure class="fig">
          <div class="panel builder">
            <div>
              <div class="field-label" style="margin-bottom:14px"><span class="h4" style="font-size:17px">Compose bid</span><span class="mono" style="color:var(--ink-3)">Auction A-104</span></div>
              <div style="margin-bottom:14px"><div class="seg" id="bidType" role="group" aria-label="Bidding type"><button aria-pressed="false">Linear</button><button aria-pressed="true">Composite</button></div></div>
              <div class="fgrid">
                <label for="cb-start">Start time<input class="input tnum" id="cb-start" type="time" value="14:00"></label>
                <label for="cb-len">Window (min)<div class="stepper"><button type="button" data-s="cb-len" data-d="-5" aria-label="Decrease window">−</button><input id="cb-len" class="tnum" value="30" inputmode="numeric"><button type="button" data-s="cb-len" data-d="5" aria-label="Increase window">+</button></div></label>
                <label for="cb-pay">Payload (MB)<div class="stepper"><button type="button" data-s="cb-pay" data-d="-10" aria-label="Decrease payload">−</button><input id="cb-pay" class="tnum" value="100" inputmode="numeric"><button type="button" data-s="cb-pay" data-d="10" aria-label="Increase payload">+</button></div></label>
                <label for="cb-amt">Bid per window ($)<div class="stepper"><button type="button" data-s="cb-amt" data-d="-10" aria-label="Decrease amount">−</button><input id="cb-amt" class="tnum" value="150" inputmode="numeric"><button type="button" data-s="cb-amt" data-d="10" aria-label="Increase amount">+</button></div></label>
              </div>
              <div class="step" id="compFields" style="margin-top:14px"><div>
                <div style="border-top:1px solid var(--line);padding-top:14px">
                  <span class="mono" style="color:var(--violet)">Composite bidding options</span>
                  <div class="fgrid" style="margin-top:10px">
                    <label for="cb-step">Step length (min)<div class="stepper"><button type="button" data-s="cb-step" data-d="-1" aria-label="Decrease step">−</button><input id="cb-step" class="tnum" value="31" inputmode="numeric"><button type="button" data-s="cb-step" data-d="1" aria-label="Increase step">+</button></div></label>
                    <label for="cb-rep">Number of repeats<div class="stepper"><button type="button" data-s="cb-rep" data-d="-1" aria-label="Decrease repeats">−</button><input id="cb-rep" class="tnum" value="2" inputmode="numeric"><button type="button" data-s="cb-rep" data-d="1" aria-label="Increase repeats">+</button></div></label>
                  </div>
                </div>
              </div></div>
            </div>
            <div>
              <div class="modal" aria-live="polite">
                <div class="modal-h"><span class="h4" style="font-size:16px">Confirm your bid</span><span class="pill comp" id="cbBadge">COMPOSITE</span></div>
                <div class="modal-b scroll-x" tabindex="0" role="region" aria-label="Your bids (scrolls sideways)">
                  <table class="tbl" style="min-width:340px"><thead><tr><th>Bid</th><th>Delivery window</th><th>Payload</th><th>Amount</th></tr></thead><tbody id="cbRows"></tbody></table>
                </div>
                <div id="cbWarn"></div>
                <div class="modal-f"><span class="tnum" id="cbTotal"></span><button class="btn" style="padding:8px 16px" type="button" id="cbAdd">Add bid</button></div>
              </div>
              <p class="caption" style="margin:12px 0 0">Change the repeats or step length and the binding bids update before commit. Auction window closes at 19:00.</p>
            </div>
          </div>
          <figcaption><span class="mono">Rebuild, interactive</span>“Step 31 minutes, repeat 2” becomes B121-1 and B121-2, each with its real delivery time.</figcaption>
        </figure>
        <h3 class="h3" style="margin:48px 0 14px">Smaller state decisions</h3>
        <div class="prose">
          <ul>
            <li><strong>Closed replaces the countdown in the same slot.</strong> When an auction ends, a red Closed badge and a closed-on time take the countdown's place, instead of a disabled control.</li>
            <li><strong>Linear and Composite badges</strong> in the bid list, so bidders with many bids can tell them apart.</li>
            <li><strong>Composite rows expand in place</strong> to show their sub-bids, rather than opening a separate page.</li>
            <li><strong>Only admins add bidders,</strong> with Active and Deactivated status in the bidder table.</li>
          </ul>
        </div>
        <figure class="fig">
          <div class="panel panel-pad" style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;justify-content:space-between">
            <div style="display:flex;flex-direction:column;gap:6px;min-width:200px">
              <span class="mono" style="color:var(--ink-3)">Auction A-104 · status slot</span>
              <div id="slot" style="min-height:40px;display:flex;align-items:center"><span class="clock" data-clock="12">00:00:12</span></div>
            </div>
            <button class="btn ghost" id="slotReset" type="button">Restart countdown</button>
          </div>
          <figcaption><span class="mono">Rebuild</span>Watch the slot when it reaches zero. One open question I'd test: the countdown looks the same at 24 hours as at 10 seconds.</figcaption>
        </figure>
      </section>
      <section class="cs-sec" data-toc="The timeline">
        <div class="sec-label"><span class="mono">04</span><span class="mono" style="color:var(--ink-3)">The timeline</span></div>
        <h2 class="h2">What I presented, what was approved, and what it needed.</h2>
        <div class="prose"><p>I designed a Live Auctions Timeline for the admin dashboard: a span of hours, bandwidth on the vertical axis, every bid drawn as a bar across its delivery window, and a tooltip with bidder, amount and time. The client found it confusing and chose a simpler card layout, which is the version that went live.</p></div>
        <figure class="fig">
          <div class="panel">
            <span class="hand hand-inline hand-up">click through all three ↓</span>
            <div class="tl-tabs" role="tablist" aria-label="Dashboard versions">
              <button role="tab" aria-selected="true" data-tl="presented" id="tab-presented">1 · As presented</button>
              <button role="tab" aria-selected="false" data-tl="shipped" id="tab-shipped">2 · What was approved</button>
              <button role="tab" aria-selected="false" data-tl="finished" id="tab-finished">3 · What it needed</button>
            </div>
            <div class="tl-stage">
              <div class="tl-pane on" data-pane="presented" role="tabpanel" aria-labelledby="tab-presented">
                <div class="tl-toolbar"><span class="mono" style="color:var(--ink-3)">Live auctions timeline</span><span class="caption">No legend · no zoom</span></div>
                <div style="position:relative">
                  <div class="tl-y"><span style="top:0">400 KBps</span></div>
                  <div class="tl" id="tlA"></div>
                  <div class="tl-x" id="tlAx"></div>
                </div>
              </div>
              <div class="tl-pane" data-pane="shipped" role="tabpanel" aria-labelledby="tab-shipped">
                <div class="tl-toolbar"><span class="mono" style="color:var(--ink-3)">Live auctions</span><span class="caption">One card per auction</span></div>
                <div class="cards3">
                  <div class="acard"><div class="row"><span class="mono">Auction</span><span class="mono">A-104</span></div><div class="clock" data-clock="87217">24:13:37</div><div class="row"><span>Window</span><span>11:00–19:00</span></div><div class="row"><span>Min. payload</span><span>50 MB</span></div><div class="row"><span>Min. bid</span><span>$120</span></div></div>
                  <div class="acard"><div class="row"><span class="mono">Auction</span><span class="mono">A-105</span></div><div class="clock" data-clock="20540">05:42:20</div><div class="row"><span>Window</span><span>13:00–17:00</span></div><div class="row"><span>Min. payload</span><span>100 MB</span></div><div class="row"><span>Min. bid</span><span>$240</span></div></div>
                  <div class="acard"><div class="row"><span class="mono">Auction</span><span class="mono">A-101</span></div><div><span class="closed">Closed</span></div><div class="row"><span>Closed on</span><span>22 Nov, 19:00</span></div><div class="row"><span>Min. payload</span><span>50 MB</span></div><div class="row"><span>Min. bid</span><span>$90</span></div></div>
                </div>
                <p class="caption" style="margin:16px 0 0">Straight to the point. And unable to show overlap, gaps or demand clustering across time.</p>
              </div>
              <div class="tl-pane" data-pane="finished" role="tabpanel" aria-labelledby="tab-finished">
                <div class="tl-toolbar">
                  <div class="tl-legend"><span><i style="background:var(--ok)"></i>Linear bid</span><span><i style="background:var(--violet)"></i>Composite bid</span><span class="caption">Length = delivery window · height = KBps requested</span></div>
                  <div class="zoom" id="zoom" role="group" aria-label="Zoom level"><button aria-pressed="true" data-z="8">8h</button><button aria-pressed="false" data-z="4">4h</button><button aria-pressed="false" data-z="2">2h</button><button aria-pressed="false" data-z="1">1h</button></div>
                </div>
                <div style="position:relative">
                  <div class="tl-y" id="tlBy"></div>
                  <div class="tl finished" id="tlB"></div>
                  <div class="tl-x" id="tlBx"></div>
                </div>
              </div>
            </div>
          </div>
          <figcaption><span class="mono">Rebuild</span>Tab 1 recreates the flaws: no legend, an unexplained “400 KBps”, a tooltip sitting on the bar it describes. Tab 3 is my reading of the finished version; hover a bar and try the zoom levels.</figcaption>
        </figure>
        <div class="options duo" style="margin-top:8px">
          <div class="opt"><span class="mono" style="color:var(--ink-3)">Timeline</span><h3 class="h4">Bids drawn across time</h3><dl><div><dt class="mono">Gives</dt><dd>Overlap, gaps and demand clustering, visible at a glance.</dd></div><div><dt class="mono">Costs</dt><dd>Needs a legend, a clear axis and zoom before anyone can read it.</dd></div></dl></div>
          <div class="opt chosen"><span class="flag mono">Approved</span><span class="mono" style="color:var(--accent-ink)">Cards</span><h3 class="h4">One card per auction</h3><dl><div><dt class="mono">Gives</dt><dd>Countdown and key figures, nothing to decode.</dd></div><div><dt class="mono">Costs</dt><dd>You rebuild the timeline in your head from timestamps.</dd></div></dl></div>
        </div>
      </section>
      <section class="cs-sec" data-toc="Reflection">
        <div class="sec-label"><span class="mono">05</span><span class="mono" style="color:var(--ink-3)">Reflection</span></div>
        <h2 class="h2">What the timeline needed.</h2>
        <div class="prose">
          <p>The version I presented was hard to read: two bar colours with no legend, an axis labelled “400 KBps” with no explanation, a tooltip covering the bar it described, and no zoom.</p>
          <p>A timeline can show where bids overlap, where the gaps are and where demand clusters, which a card layout cannot. With a legend, a clear axis and zoom added, it would be worth testing with admins against the card layout.</p>
        </div>
        <blockquote class="pull">When a complex idea is rejected, check whether people are rejecting the idea or how it was explained.</blockquote>
      </section>
      <section class="cs-sec" data-toc="What I'd change">
        <div class="sec-label"><span class="mono">06</span><span class="mono" style="color:var(--ink-3)">What I'd change</span></div>
        <h2 class="h2">Finish the chart before defending it.</h2>
        <ol class="crit" style="margin-top:28px">
          <li class="worst"><div><b>The timeline needed a legend, an axis and zoom</b><p>An unlabelled chart was judged as a confusing idea. Next time the legend, axis and zoom ship with the first version.</p></div><span class="k">Legibility</span></li>
          <li><div><b>Inconsistent button labels</b><p>Submit in one state and Add Bid in another, for the same action. Both should be Add Bid.</p></div><span class="k">Consistency</span></li>
          <li><div><b>A calm countdown at ten seconds</b><p>I'd check whether the timer should escalate as an auction nears its close.</p></div><span class="k">To test</span></li>
        </ol>
      </section>
      <button class="next" data-go="work-svastha"><span class="mono" style="color:var(--ink-3)">Next case study</span><span class="h1" style="display:block;margin-top:12px">Svastha <span class="ar" aria-hidden="true">→</span></span></button>
    </div>
  </div>
</article>
