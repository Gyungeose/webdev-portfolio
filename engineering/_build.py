#!/usr/bin/env python3
"""Builds the project detail pages for portfolio.mauricefrancis.com."""
import os
ROOT = os.path.dirname(os.path.abspath(__file__))

HEAD = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Maurice Francis</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://portfolio.mauricefrancis.com/projects/{slug}/">
<meta property="og:type" content="article">
<meta property="og:title" content="{title} · Maurice Francis">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://portfolio.mauricefrancis.com/projects/{slug}/">
<meta property="og:image" content="https://portfolio.mauricefrancis.com{og}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4f0e8">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css?v=3">
</head>
<body>
<header><div class="wrap">
  <a class="brand" href="/" aria-label="Maurice Francis, home"><svg viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="5" fill="#16120e"/><path d="M3 14h5l2-5 3 10 3-8 2 3h5" fill="none" stroke="#f4f0e8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Maurice Francis</a>
  <nav class="mono"><a href="/#projects" aria-current="page">Projects</a><a class="opt" href="/#experience">Experience</a><a class="opt" href="/#about">About</a><a href="/#contact">Contact</a></nav>
</div></header>
<main>
<div class="wrap">
  <p class="crumbs mono"><a href="/#projects">← All projects</a></p>
  <div class="ptitle">
    <span class="pill {pillc} mono"><i></i>{status}</span>
    <h1>{title}</h1>
    <p class="sub">{sub}</p>
    <dl class="facts mono">{facts}</dl>
  </div>
"""

FOOT = """
  <nav class="next" aria-label="More projects">{prev}{nxt}</nav>
</div>
</main>
<footer><div class="wrap mono"><span>© <span id="yr">2027</span> Maurice Francis</span><span><a href="https://mauricefrancis.com/">mauricefrancis.com</a> · <a href="https://github.com/Gyungeose">GitHub</a></span></div></footer>
<script src="/assets/site.js?v=2"></script>
</body>
</html>
"""

ORDER = [("ecg", "ECG Signal Processor"), ("stepper", "Pan-Tompkins Stepper"), ("flight-stick", "Flight Stick Controller"), ("websites", "Production websites")]


def facts(pairs):
    return "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in pairs)


def nav(slug):
    i = [s for s, _ in ORDER].index(slug)
    p = ORDER[i - 1]
    n = ORDER[(i + 1) % len(ORDER)]
    prev = f'<a href="/projects/{p[0]}/"><span class="mono">← Previous</span><b>{p[1]}</b></a>'
    nxt = f'<a class="r" href="/projects/{n[0]}/"><span class="mono">Next →</span><b>{n[1]}</b></a>'
    return prev, nxt


def page(slug, title, desc, sub, status, pillc, fact_pairs, body, og="/media/og.jpg"):
    prev, nxt = nav(slug)
    html = HEAD.format(title=title, desc=desc, slug=slug, og=og, sub=sub, status=status, pillc=pillc, facts=facts(fact_pairs)) + body + FOOT.format(prev=prev, nxt=nxt)
    os.makedirs(f"{ROOT}/projects/{slug}", exist_ok=True)
    open(f"{ROOT}/projects/{slug}/index.html", "w").write(html)


# ---------------- ECG ----------------
ecg = """
  <figure class="figure rv"><video src="/media/ecg-monitor.mp4" poster="/media/ecg-monitor.jpg" muted loop playsinline preload="metadata" data-autoplay></video></figure>
  <p class="figcap">The live display: filtered ECG sweeping at 25 mm/s, with each detected R-peak marked.</p>

  <div class="block">
    <p class="mono kicker">Abstract</p>
    <h2>A bedside-style ECG monitor, built from the signal up</h2>
    <p>The goal is a system that takes a raw ECG stream, finds every heartbeat in real time, measures how the rhythm varies, classifies each beat and flags possible atrial fibrillation, then shows it all the way a clinical monitor would. It's written in Python as single-purpose modules so each stage can be tested, swapped or validated on its own.</p>
    <p>It's also the first piece of a longer research plan. Public ECG datasets barely include Caribbean patients, so the pipeline is built from the start to be tested on new populations, and eventually on recordings from a low-cost single-lead device of my own.</p>
    <div class="stats">
      <div><b>279,461</b><span>beats in the classifier dataset</span></div>
      <div><b>121</b><span>records from MIT-BIH and INCART</span></div>
      <div><b>7</b><span>beat classes</span></div>
      <div><b>~3,850</b><span>lines of Python</span></div>
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Architecture</p>
    <h2>One stage per module</h2>
    <div class="chain" aria-label="Pipeline"><span>data_sources</span><em>→</em><span>buffer</span><em>→</em><span>filters</span><em>→</em><span>detection</span><em>→</em><span>metrics</span><em>→</em><span>arrhythmia</span><em>→</em><span>display</span></div>
    <p>Data arrives from MIT-BIH, CSV files, a serial port, a network stream or a synthetic generator. A streaming buffer cuts it into 3-second chunks with 1 second of overlap so filters don't ring at the chunk edges. From there the signal splits in two: a 5–15 Hz band for detection, where the QRS complex is strongest, and 0.5–40 Hz for display, which keeps the full P-QRS-T shape a clinician needs to see.</p>
  </div>

  <div class="block">
    <p class="mono kicker">Signal conditioning</p>
    <h2>From noisy to readable</h2>
    <div class="two">
      <figure class="figure" style="background:#fff"><img src="/media/raw-ecg.jpg" alt="Raw ECG from MIT-BIH record 100, lead II" loading="lazy" width="1400" height="731"></figure>
      <figure class="figure" style="background:#fff"><img src="/media/filtered-ecg.jpg" alt="Raw and Butterworth-filtered ECG overlaid" loading="lazy" width="1400" height="731"></figure>
    </div>
    <p class="figcap">Early prototype plots: MIT-BIH record 100 raw (left), and overlaid with a Butterworth-filtered version (right). The DC offset is removed and baseline wander flattened before detection.</p>
    <p>Filters are designed as second-order sections and applied statefully, so each chunk picks up where the last one left off. That matters in streaming: restarting a filter every chunk would put a glitch at every boundary.</p>
  </div>

  <div class="block">
    <p class="mono kicker">Beat detection</p>
    <h2>Pan-Tompkins, with the fixes real signals need</h2>
    <div class="two">
      <div>
        <p>The detector follows Pan and Tompkins: differentiate to emphasise the steep QRS slopes, square to make everything positive and exaggerate large values, then integrate over a 150 ms window to turn each complex into a single hump.</p>
        <p>Two adaptive thresholds track signal and noise levels as they drift. A 250 ms refractory period stops one beat being counted twice, searchback goes looking for missed beats when an RR interval runs long, and slope and polarity checks reject T waves that look like beats.</p>
        <div class="btns"><a class="btn" href="/projects/stepper/">See it stage by stage →</a></div>
      </div>
      <figure class="figure" style="background:#fff"><img src="/media/streaming-plot.jpg" alt="Streaming plot: display ECG with detected R-peaks, Pan-Tompkins integrator output and chunk boundaries" loading="lazy" width="1350" height="1400"></figure>
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Classification &amp; measurement</p>
    <h2>What each beat is, and where its waves are</h2>
    <table class="t">
      <thead><tr><th>Component</th><th>Approach</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Beat classifier</td><td>15 features per beat, Random Forest with class weights. Normal, PVC, PAC, left and right bundle branch block, paced, escape. Train and test split by record.</td><td>Strong on normal beats and PVCs; BBB recall ~0.28 and PAC precision 0.37 so far</td></tr>
        <tr><td>Fiducial points</td><td>P, Q, R, S and T, with slope-based QRS onset and offset. Threshold tuned on one half of the QT Database, checked on the other.</td><td>−4 ms QRS-duration bias on held-out records</td></tr>
        <tr><td>HRV</td><td>RMSSD, coefficient of variation, mean RR and heart rate from the detected beats.</td><td>Working</td></tr>
        <tr><td>AF detector</td><td>Rule-based: flags irregularity when CV &gt; 15% and RMSSD &gt; 50 ms, with 3-in / 3-out hysteresis so it doesn't flicker.</td><td>Working; not yet scored against annotated AF</td></tr>
      </tbody>
    </table>
    <div class="callout"><b>Why split by record?</b> Splitting beats at random puts the same patient in both training and test sets, and the score goes up for the wrong reason. Splitting by record keeps the test patients unseen. Grouped cross-validation showed that dropping absolute-voltage features doesn't fix the bundle branch block results on new patients, which is the next thing to investigate.</div>
  </div>

  <div class="block">
    <p class="mono kicker">Next steps</p>
    <h2>Validation before features</h2>
    <ol class="steps">
      <li><div><b>R-peak validation on all 48 MIT-BIH records</b><span>Beat-by-beat sensitivity, positive predictivity and F1 against the reference annotations, following ANSI/AAMI EC57 conventions.</span></div></li>
      <li><div><b>Score the AF detector at the rhythm level</b><span>Episode sensitivity, episode PPV and duration sensitivity on MIT-BIH and the MIT-BIH Atrial Fibrillation Database.</span></div></li>
      <li><div><b>Group splits by patient, not just record</b><span>Some databases hold several records from one person, which can still leak across a record-level split.</span></div></li>
      <li><div><b>A low-cost single-lead ECG prototype</b><span>Battery-powered hardware that runs this pipeline on its own recordings.</span></div></li>
      <li><div><b>External validation in Grenada</b><span>The long-term question: does an automated classifier detect AF in local primary-care patients as well as clinicians?</span></div></li>
    </ol>
    <p class="figcap" style="margin-top:18px">The code is in a private repository while the research is in progress. Happy to walk through it on request.</p>
  </div>
"""
page("ecg", "ECG Signal Processor", "A real-time ECG signal-processing and arrhythmia-detection pipeline in Python: Pan-Tompkins QRS detection, HRV, a 7-class beat classifier and AF flagging.",
     "Real-time ECG filtering, beat detection, beat classification and atrial fibrillation flagging in Python, drawn live like a bedside monitor.",
     "Active research", "act",
     [("Year", "2026 – now"), ("Role", "Solo: design, code, validation"), ("Stack", "Python, NumPy, SciPy, scikit-learn, PyQt6"), ("Data", "MIT-BIH, INCART, QT Database")], ecg, og="/media/ecg-monitor.jpg")

# ---------------- Stepper ----------------
stepper = """
  <div class="demo rv"><iframe src="/ecg/stepper/" title="Pan-Tompkins stepper, interactive demo" loading="lazy"></iframe></div>
  <p class="figcap" style="margin-top:10px"><a href="/ecg/stepper/">Open full screen ↗</a> · ECG data: MIT-BIH Arrhythmia Database, record 203, via PhysioNet.</p>

  <div class="block">
    <p class="mono kicker">Why I built it</p>
    <h2>Understanding the detector, not just running it</h2>
    <p>Pan-Tompkins is a chain of simple steps, but it's easy to use it as a black box. The stepper shows a messy real recording after every stage (notch, high-pass, band-pass, derivative, squaring, moving-window integration, then thresholds and peak picking) and lets you change the settings to see what breaks.</p>
    <p>Record 203 is a deliberately hard one, with noise and frequent premature ventricular beats. The cardiologists' labels are drawn on top, so you can check each detection against the reference.</p>
  </div>

  <div class="block">
    <p class="mono kicker">Engineering notes</p>
    <h2>Keeping two implementations honest</h2>
    <div class="stats">
      <div><b>9</b><span>stages you can step through</span></div>
      <div><b>~5×10⁻⁶</b><span>max difference vs. the Python filters</span></div>
      <div><b>19 / 20</b><span>beats found in the 5–15 s window with classical thresholds</span></div>
      <div><b>0</b><span>dependencies: one self-contained page</span></div>
    </div>
    <p>The filters are reimplemented in JavaScript and checked against the Python pipeline's output, agreeing to within about five millionths. A dashed overlay of the Python result can be switched on at default settings, so the demo and the real detector can't quietly drift apart.</p>
  </div>
"""
page("stepper", "Pan-Tompkins Stepper", "An interactive, stage-by-stage walkthrough of the Pan-Tompkins QRS detector on a real MIT-BIH recording.",
     "An interactive tool that takes the classic QRS detector apart, stage by stage, on a real recording from the MIT-BIH Arrhythmia Database.",
     "Live demo", "live",
     [("Year", "2026"), ("Role", "Solo"), ("Stack", "JavaScript, Python (data prep)"), ("Data", "MIT-BIH record 203")], stepper, og="/media/stepper-cover.jpg")

# ---------------- Flight stick ----------------
fs = """
  <figure class="figure rv"><img src="/media/flight-cover.svg" alt="Concept sketch of the flight stick: gimbal, grip, Hall sensors and microcontroller" width="1280" height="800"></figure>
  <p class="figcap">Concept sketch. The first photos go here once Phase 0 is on the bench.</p>

  <div class="block">
    <p class="mono kicker">Abstract</p>
    <h2>A store-bought-quality controller, from scratch</h2>
    <p>A two-axis flight stick and a separate throttle, with my own CAD, my own prints and my own firmware. The benchmark is the Thrustmaster T.Flight HOTAS 4/5. The controller enumerates as a native USB game controller, so Windows needs no drivers.</p>
    <p>The real point is learning how mechanical, electronic and software systems meet, so the build is split into phases that each improve one link in the chain, with every print version logged, failures included.</p>
    <div class="chain" aria-label="Signal chain"><span>Hand</span><em>→</em><span>Gimbal rotates</span><em>→</em><span>Sensor reads angle</span><em>→</em><span>Board converts</span><em>→</em><span>PC moves the plane</span></div>
  </div>

  <div class="block">
    <p class="mono kicker">Requirements</p>
    <h2>Targets</h2>
    <table class="t">
      <thead><tr><th>Spec</th><th>Target</th><th>Why</th></tr></thead>
      <tbody>
        <tr><td>Axes</td><td>Pitch, roll, throttle</td><td>Matches the benchmark; twist rudder is a stretch goal</td></tr>
        <tr><td>Sensing</td><td>Hall-effect (AS5600 / SS49E)</td><td>Contactless, so no wear or jitter; potentiometers only for prototyping</td></tr>
        <tr><td>Resolution</td><td>10-bit or better</td><td>Smooth small corrections</td></tr>
        <tr><td>Inputs</td><td>8+ buttons, 1 hat switch</td><td>Placed where I want them</td></tr>
        <tr><td>Interface</td><td>USB HID on an ATmega32U4</td><td>Native USB, no drivers</td></tr>
        <tr><td>Parts cost</td><td>Under US$80</td><td>Well below a retail HOTAS</td></tr>
      </tbody>
    </table>
  </div>

  <div class="block">
    <p class="mono kicker">Plan</p>
    <h2>Five phases, each one link in the chain</h2>
    <ol class="steps">
      <li><div><b>Proof of concept</b><span>Board plus one knob that shows up as a joystick in Windows. Teaches ADCs and USB HID, and proves the whole chain before money goes into mechanics.</span></div></li>
      <li><div><b>Throttle</b><span>A single-axis lever with friction. The simplest mechanism: practice for 3D-printing tolerances, layer orientation and wall thickness.</span></div></li>
      <li><div><b>Gimbal</b><span>Two axes with bearings and spring centering. The hardest part, so it comes once I know how the printer behaves.</span></div></li>
      <li><div><b>Grip</b><span>Ergonomic handle with a hat switch and buttons: wiring in tight spaces and button matrices.</span></div></li>
      <li><div><b>Hall-effect upgrade</b><span>Swap potentiometers for magnetic sensors and measure jitter before and after, with numbers.</span></div></li>
    </ol>
    <div class="callout"><b>Status:</b> planned and documented, with a vision, a learning path and the firmware repository set up. The build is paused until parts are in the budget; Phase 0 is first.</div>
    <div class="btns"><a class="btn" href="https://github.com/Gyungeose/Flight-Stick-Controller">View the repository ↗</a></div>
  </div>
"""
page("flight-stick", "Flight Stick Controller", "A DIY USB flight stick and throttle: SolidWorks CAD, 3D printing and ATmega32U4 firmware with Hall-effect sensing.",
     "A CAD-designed, 3D-printed joystick and throttle with custom firmware that Windows sees as a native game controller.",
     "Planning", "plan",
     [("Year", "2026"), ("Role", "Solo"), ("Stack", "Arduino C++, USB HID, SolidWorks"), ("Fabrication", "FDM 3D printing")], fs)

# ---------------- Websites ----------------
web = """
  <figure class="figure rv"><img src="/media/web-vhc.jpg" alt="Value Health Clinic website" width="1600" height="1000"></figure>
  <p class="figcap">Value Health Clinic: a family practice and medical store in St. David, Grenada.</p>

  <div class="block">
    <p class="mono kicker">Overview</p>
    <h2>Real businesses, hand-coded</h2>
    <p>I design, build and host websites for small businesses in Grenada and the Caribbean. No templates or page builders: plain HTML, CSS and JavaScript, deployed as Cloudflare Workers from Git, so every push goes live in about a minute.</p>
    <div class="stats">
      <div><b>2</b><span>hand-coded client sites in production</span></div>
      <div><b>150+</b><span>products in the clinic catalogue</span></div>
      <div><b>3</b><span>concept builds for tourism businesses</span></div>
      <div><b>US$0</b><span>monthly hosting on Cloudflare</span></div>
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Selected builds</p>
    <h2>What's under the hood</h2>
    <div class="two">
      <div><figure class="figure"><img src="/media/web-vhc.jpg" alt="Value Health Clinic" loading="lazy" width="1600" height="1000"></figure><p><b>Value Health Clinic</b> · The header shows whether the doctor is in right now, computed from the clinic's hours in Grenada time. A searchable catalogue of 150+ products, structured data for Google, and redirects so old links from the previous site still land on the right page. I also designed the logo.</p><p><a href="https://valuehealthclinic.biz/">valuehealthclinic.biz ↗</a></p></div>
      <div><figure class="figure"><img src="/media/web-mim.jpg" alt="Make It Memorable" loading="lazy" width="1600" height="1000"></figure><p><b>Make It Memorable</b> · An event stylist's site with a table styler, a rental catalogue that fills a quote basket, and quote requests sent pre-written to WhatsApp. Video strips load only when scrolled into view and fall back to a still frame for data savers.</p><p><a href="https://makeitmemorable.org/">makeitmemorable.org ↗</a></p></div>
    </div>
    <div class="two" style="margin-top:10px">
      <div><figure class="figure"><img src="/media/web-blue-eel.jpg" alt="Blue Eel Dive Co. concept" loading="lazy" width="1600" height="1000"></figure><p><b>Blue Eel Dive Co. (concept)</b> · A dive shop page that sinks from the surface to 30 metres as you scroll, with a depth gauge, rising bubbles on a canvas and a tappable dive-site profile.</p><p><a href="https://mauricefrancis.com/concepts/blue-eel/">Open the concept ↗</a></p></div>
      <div><div class="callout" style="margin-top:0"><b>Engineering habits from the web work:</b> performance budgets (lazy-loaded media, compressed video), accessibility (reduced-motion fallbacks, alt text), DNS and hosting migrations without losing search traffic, and analytics to see what people actually use.</div><div class="btns"><a class="btn solid" href="https://mauricefrancis.com/projects">See all the web work ↗</a></div></div>
    </div>
  </div>
"""
page("websites", "Production websites", "Hand-coded websites for a clinic and an event business in Grenada, plus concept builds, deployed on Cloudflare Workers.",
     "Sites for a clinic and an event business, plus concept builds for tourism businesses: hand-coded and running on Cloudflare.",
     "In production", "live",
     [("Year", "2026 – now"), ("Role", "Founder: design, build, hosting"), ("Stack", "HTML, CSS, JavaScript, WebGL"), ("Hosting", "Cloudflare Workers")], web, og="/media/web-vhc.jpg")
print("built")
