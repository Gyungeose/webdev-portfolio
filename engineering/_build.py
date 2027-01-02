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
<link rel="stylesheet" href="/assets/site.css?v=4">
</head>
<body>
<header><div class="wrap">
  <a class="brand" href="/" aria-label="Maurice Francis, home"><svg viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="5" fill="#16120e"/><path d="M3 14h5l2-5 3 10 3-8 2 3h5" fill="none" stroke="#f4f0e8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Maurice Francis</a>
  <nav class="mono"><a href="/#projects" aria-current="page">Projects</a><a class="opt" href="/#about">About</a><a href="/resume/">Resume</a><a class="opt" href="/#contact">Contact</a></nav>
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
<footer><div class="wrap mono"><span>© <span id="yr">2027</span> Maurice Francis</span><span>I also design websites: <a href="https://mauricefrancis.com/">mauricefrancis.com</a></span></div></footer>
<script src="/assets/site.js?v=2"></script>
</body>
</html>
"""

ORDER = [("ecg", "ECG Signal Processor"), ("flight-stick", "Flight Stick Controller")]


def facts(pairs):
    return "".join(f"<div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in pairs)


def nav(slug):
    i = [s for s, _ in ORDER].index(slug)
    p = ORDER[i - 1]
    n = ORDER[(i + 1) % len(ORDER)]
    prev = '<a href="/#projects"><span class="mono">← Back</span><b>All projects</b></a>'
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
    <p class="mono kicker">Scope</p>
    <h2>Not a coding project: the first piece of a research pipeline</h2>
    <p>The question this code is building towards is one I want to answer in medical school: <b>can an automated classifier detect atrial fibrillation in Grenadian primary-care patients as well as clinicians can?</b> AF is common, easy to miss and a major cause of stroke, and Caribbean patients are barely represented in the public ECG datasets these tools are trained on.</p>
    <p>So the rule for every decision is whether it moves the work towards results that are credible and publishable: validation first, features second.</p>
    <div class="timeline">
      <div class="now"><span class="mono">2026 – 2027</span><b>Pre-med: build and validate</b><p>R-peak detection and an AF detector validated on public data, the beat classifier as supporting work, a written-up result, and a low-cost single-lead ECG prototype that runs this code.</p></div>
      <div><span class="mono">2028 →</span><b>Medical school: the thesis</b><p>Test the pipeline against cardiologist-confirmed 12-lead ECGs from local clinics, under ethics board approval, and compare my device with the clinic's machine.</p></div>
      <div><span class="mono">After</span><b>Residency &amp; fellowship</b><p>Further AF and electrophysiology research, and clinical-grade device work.</p></div>
    </div>
    <div class="stats">
      <div><b>~3,850</b><span>lines of Python across single-purpose modules</span></div>
      <div><b>279,461</b><span>labelled beats in the classifier dataset</span></div>
      <div><b>121</b><span>records from MIT-BIH and INCART</span></div>
      <div><b>27</b><span>test records never seen in training</span></div>
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Architecture</p>
    <h2>One stage per module</h2>
    <div class="chain" aria-label="Pipeline"><span>data_sources</span><em>→</em><span>buffer</span><em>→</em><span>filters</span><em>→</em><span>detection</span><em>→</em><span>metrics</span><em>→</em><span>arrhythmia</span><em>→</em><span>display</span></div>
    <p>Data arrives from MIT-BIH, CSV files, a serial port, a network stream or a synthetic generator, and the source layer is kept separate so clinic exports can be added later without rewriting the pipeline. A streaming buffer cuts the signal into 3-second chunks with 1 second of overlap so filters don't ring at the edges. Then it splits in two: a 5–15 Hz band for detection, where the QRS complex is strongest, and 0.5–40 Hz for display, which keeps the full P-QRS-T shape a clinician needs to see.</p>
    <div class="two">
      <figure class="figure" style="background:#fff"><img src="/media/raw-ecg.jpg" alt="Raw ECG from MIT-BIH record 100, lead II" loading="lazy" width="1400" height="731"></figure>
      <figure class="figure" style="background:#fff"><img src="/media/filtered-ecg.jpg" alt="Raw and Butterworth-filtered ECG overlaid" loading="lazy" width="1400" height="731"></figure>
    </div>
    <p class="figcap">Early prototype plots: MIT-BIH record 100 raw (left), and overlaid with a Butterworth-filtered version (right).</p>
    <p>Filters are second-order sections applied statefully, so each chunk picks up where the last left off. Restarting a filter every chunk would put a glitch at every boundary.</p>
  </div>

  <div class="block" id="stepper">
    <p class="mono kicker">Beat detection · interactive</p>
    <h2>Pan-Tompkins, taken apart stage by stage</h2>
    <p>The detector differentiates the signal to emphasise steep QRS slopes, squares it, then integrates over 150 ms so each complex becomes one hump. Two adaptive thresholds track signal and noise, a 250 ms refractory period stops double counting, searchback looks for missed beats when an RR interval runs long, and slope and polarity checks reject T waves. To understand it rather than run it as a black box, I built a stepper: a noisy real recording after every stage, with settings you can change to see what breaks.</p>
  </div>
  <div class="demo rv"><iframe src="/ecg/stepper/" title="Pan-Tompkins stepper, interactive demo" loading="lazy"></iframe></div>
  <p class="figcap" style="margin-top:10px"><a href="/ecg/stepper/">Open full screen ↗</a> · MIT-BIH Arrhythmia Database, record 203 (noisy, with frequent premature ventricular beats), via PhysioNet. The cardiologists' labels are drawn on top.</p>
  <div class="stats" style="margin-top:18px">
    <div><b>19 / 20</b><span>beats found in the 5–15 s window with classical thresholds</span></div>
    <div><b>~5×10⁻⁶</b><span>max difference between the page's filters and the Python pipeline</span></div>
    <div><b>9</b><span>stages to step through</span></div>
    <div><b>0</b><span>dependencies: one self-contained page</span></div>
  </div>

  <div class="block">
    <p class="mono kicker">Results · beat classifier</p>
    <h2>Good on normal beats and PVCs. Bundle branch block doesn't generalise yet.</h2>
    <p>Each beat becomes 15 features (RR intervals, wave amplitudes, QRS and QT durations and more), and a Random Forest with class weights sorts them into seven classes. Train and test are split by record rather than by beat, so no test recording is seen in training. (Grouping by patient is the next fix; see below.)</p>
    <figure class="figure" style="background:#fbf9f4;max-width:860px"><img src="/media/ecg-rf-results.png" alt="Left: confusion matrix of the beat classifier on 27 held-out records, as percent of each true class. Right: precision and recall per class." loading="lazy" width="1600" height="752"></figure>
    <p class="figcap">Random Forest on 27 held-out records (58,804 beats). Left: where each true class's beats went. Right: precision and recall per class. Escape and paced beats appear only in training records, so they have no test score.</p>
    <table class="results">
      <thead><tr><th>Class</th><th>Test beats</th><th>Precision</th><th>Recall</th></tr></thead>
      <tbody>
        <tr><td>Normal</td><td>46,723</td><td>0.88</td><td>0.99</td></tr>
        <tr><td>PVC (premature ventricular)</td><td>5,431</td><td>0.96</td><td>0.94</td></tr>
        <tr><td>PAC (premature atrial)</td><td>994</td><td>0.87</td><td class="bad">0.39</td></tr>
        <tr><td>Left bundle branch block</td><td>2,491</td><td class="bad">0.00</td><td class="bad">0.00</td></tr>
        <tr><td>Right bundle branch block</td><td>3,165</td><td class="bad">0.00</td><td class="bad">0.00</td></tr>
      </tbody>
    </table>
    <p>The failures are the interesting part. Almost every bundle branch block beat in the test records is called normal: the model learned what BBB looks like in the training patients, not what defines it. Two of the right bundle branch block test records measure a QRS of only about 70 ms, when BBB by definition widens it past 120 ms, so the QRS measurement on those records is the first thing to investigate. Grouped cross-validation already showed that dropping absolute-voltage features doesn't fix it. When the model calls a beat a premature atrial beat it's usually right, but it misses most of them, which makes sense: they differ from normal beats mainly in timing.</p>
    <p class="figcap">Reproduced on 1 January 2027 by running the training script unchanged on the saved dataset and split (seed 0).</p>
  </div>

  <div class="block">
    <p class="mono kicker">Measurement</p>
    <h2>Where the waves start and end</h2>
    <table class="t">
      <thead><tr><th>Component</th><th>Approach</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>Fiducial points</td><td>P, Q, R, S and T, with slope-based QRS onset and offset. The slope threshold was tuned on one half of the QT Database's records and checked on the other half.</td><td>−4 ms QRS-duration bias on held-out records</td></tr>
        <tr><td>HRV</td><td>RMSSD, coefficient of variation, mean RR and heart rate from the detected beats.</td><td>Working</td></tr>
        <tr><td>AF detector</td><td>Rule-based: flags irregularity when the coefficient of variation of RR intervals is over 0.15 and RMSSD over 50 ms, with 3-in / 3-out hysteresis so it doesn't flicker.</td><td>Working; not yet scored against annotated AF</td></tr>
      </tbody>
    </table>
  </div>

  <div class="block">
    <p class="mono kicker">Honest status</p>
    <h2>What isn't validated yet</h2>
    <div class="callout"><b>Known gaps.</b> The R-peak detector hasn't been scored across the full MIT-BIH database yet, and every downstream number (RR intervals, features, AF) inherits its errors. The AF detector has never been scored against AF rhythm annotations. The INCART database holds several records per patient, so a record-level split can still put one person in both train and test; splits need to be by patient. And there's no separate validation set yet, so tuning has leaned on the test records.</div>
    <p>Listing these is deliberate. A result only means something if you can say against which reference, on which records and with which metric, and these are the places where I can't yet.</p>
  </div>

  <div class="block">
    <p class="mono kicker">Next steps</p>
    <h2>Validation before features</h2>
    <ol class="steps">
      <li><div><b>R-peak validation on all 48 MIT-BIH records</b><span>Beat-by-beat sensitivity, positive predictivity and F1 against the reference annotations with a 150 ms matching window, following ANSI/AAMI EC57 conventions. In progress.</span></div></li>
      <li><div><b>Score AF detection at the rhythm level</b><span>Episode sensitivity, episode PPV and duration sensitivity on MIT-BIH and the MIT-BIH Atrial Fibrillation Database, then 10-second 12-lead recordings from PTB-XL and Chapman-Shaoxing.</span></div></li>
      <li><div><b>Fix the splits</b><span>Group by patient, add a validation set, and look into the bundle branch block records.</span></div></li>
      <li><div><b>Write it up</b><span>Reproducible tables, one command each, for a preprint or conference abstract.</span></div></li>
      <li><div><b>A single-lead ECG prototype</b><span>Battery-powered only, treated as a research device, running this pipeline on its own recordings.</span></div></li>
    </ol>
    <p class="figcap" style="margin-top:18px">The code is in a private repository while the research is in progress. Happy to walk through it on request.</p>
  </div>
"""
page("ecg", "ECG Signal Processor", "A real-time ECG signal-processing and arrhythmia-detection pipeline in Python, built as the first piece of an atrial fibrillation research plan: Pan-Tompkins detection, a beat classifier, AF flagging and an interactive detector walkthrough.",
     "Real-time ECG filtering, beat detection, beat classification and atrial fibrillation flagging in Python, built as the first piece of a research plan that runs into medical school.",
     "Active research", "act",
     [("Year", "2026 – now"), ("Role", "Solo: design, code, validation"), ("Stack", "Python, NumPy, SciPy, scikit-learn, PyQt6"), ("Data", "MIT-BIH, INCART, QT Database")], ecg, og="/media/ecg-monitor.jpg")


# ---------------- Flight stick ----------------
fs = """
  <figure class="figure rv"><img src="/media/flight-placeholder.svg" alt="Placeholder image: photos of the flight stick build are coming" width="1280" height="800"></figure>
  <p class="figcap">Placeholder. The first photos go here once Phase 0 is on the bench.</p>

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

print("built")
