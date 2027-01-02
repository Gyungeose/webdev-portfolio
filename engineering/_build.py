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
<link rel="stylesheet" href="/assets/site.css?v=6">
</head>
<body>
{header}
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
{footer}
<script src="/assets/site.js?v=4"></script>
</body>
</html>
"""

ORDER = [("ecg", "ECG Signal Processor"), ("flight-stick", "Flight Stick Controller"), ("cad", "SolidWorks parts & studies")]


STAR = '<svg class="star" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#16120e"/><path d="M32 6.4C33.54 26.88 37.12 30.46 57.6 32C37.12 33.54 33.54 37.12 32 57.6C30.46 37.12 26.88 33.54 6.4 32C26.88 30.46 30.46 26.88 32 6.4Z" fill="#f4f0e8"/></svg>'
EMAIL = "f.maurice.md@gmail.com"
LINKEDIN = ""  # set to the profile URL to show it in the footer


def HEADER(active):
    links = [("work", "/", "Portfolio"), ("resume", "/resume/", "Resume"), ("about", "/about/", "About")]
    cur = ' aria-current="page"'
    nav = "".join(f'<a href="{h}"{cur if k == active else ""}>{t}</a>' for k, h, t in links)
    return (f'<header><div class="wrap"><a class="brand" href="/" aria-label="Maurice Francis, home">{STAR}<span>Maurice Francis</span></a>'
            f'<nav aria-label="Pages">{nav}</nav><a class="cta" href="mailto:{EMAIL}">Email me</a></div></header>')


PILE = [("S", 2, 40, -70), ("I", 12, 30, 24), ("C", 18, 0, -12), ("F", 27, 38, 100), ("U", 33, 6, 160), ("N", 44, 30, -30), ("A", 50, 46, 14),
        ("R", 58, 4, -40), ("M", 63, 40, 8), ("E", 72, 10, 76), ("A", 76, 44, -22), ("R", 84, 8, 30), ("I", 88, 40, -80), ("C", 90, 2, 118)]


def FOOTER():
    pile = "".join(f'<span style="left:{l}%;top:{t}%;transform:rotate({r}deg)">{c}</span>' for c, l, t, r in PILE)
    contact = [f'<li><a href="mailto:{EMAIL}">{EMAIL}</a></li>']
    if LINKEDIN:
        contact.append(f'<li><a href="{LINKEDIN}">LinkedIn</a></li>')
    contact.append('<li><a href="https://github.com/Gyungeose">GitHub</a></li>')
    return ('<footer class="big"><div class="wrap">'
            f'<div class="pile" aria-hidden="true">{pile}</div>'
            f'<div class="frow"><div><a class="brand" href="/">{STAR}<span>Maurice Francis</span></a></div>'
            f'<div><h5>Contact</h5><ul>{"".join(contact)}</ul></div>'
            '<div><h5>Pages</h5><ul><li><a href="/">Portfolio</a></li><li><a href="/resume/">Resume</a></li><li><a href="/about/">About</a></li></ul></div></div>'
            '<div class="fbot"><span>© <span id="yr">2027</span> Maurice Francis</span><span>I also design websites: <a href="https://mauricefrancis.com/">mauricefrancis.com</a></span></div>'
            '</div></footer>')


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
    html = HEAD.format(header=HEADER("work"), title=title, desc=desc, slug=slug, og=og, sub=sub, status=status, pillc=pillc, facts=facts(fact_pairs)) + body + FOOT.format(footer=FOOTER(), prev=prev, nxt=nxt)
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


# ---------------- CAD ----------------
def tile(img, title, cap, alt=None):
    return (f'<figure><div class="tile"><img src="/media/{img}.png" alt="{alt or title}" loading="lazy" width="800" height="600"></div>'
            f'<figcaption><b>{title}</b>{cap}</figcaption></figure>')

cad = f"""
  <figure class="figure rv" style="background:#fff"><img src="/media/cad-cover.jpg" alt="Six SolidWorks parts: a candlestick, a pressure plate, a spray nozzle, a sheet-metal bracket, a chess pawn and a motor housing" width="1280" height="800"></figure>
  <p class="figcap">Renders taken from the SolidWorks files themselves: every image on this page is a part I modelled.</p>

  <div class="block">
    <p class="mono kicker">Overview</p>
    <h2>Learning CAD by making things</h2>
    <p>I taught myself SolidWorks in 2024, working up from revolved parts to sheet metal, engineering drawings and my first simulation studies. It's the tool I use for robot design for the FIRST Global Challenge, and the one the flight stick will be designed in.</p>
    <div class="stats">
      <div><b>15</b><span>parts and drawings on this page</span></div>
      <div><b>3</b><span>fully dimensioned drawings</span></div>
      <div><b>2</b><span>simulation studies: thermal and drop test</span></div>
      <div><b>2024</b><span>self-taught, from scratch</span></div>
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Revolved &amp; lofted parts</p>
    <h2>Profiles, revolves and fillets</h2>
    <div class="gallery">
      {tile("cad-candlestick", "Candlestick", "Revolved body with a swept handle.")}
      {tile("cad-pawn", "Chess pawn", "Part of a chess set project, with its own drawing below.")}
      {tile("cad-rook", "Chess rook", "Revolve with cut battlements.")}
      {tile("cad-nozzle", "Spray nozzle", "Trigger-style nozzle head: the most complex surfaces here.")}
      {tile("cad-hammerhead", "Hammer head", "Claw hammer head from extrudes and cuts.")}
      {tile("cad-egg", "Egg", "Modelled for a drop-test study.")}
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Sheet metal</p>
    <h2>Bends, reliefs and flat patterns</h2>
    <div class="gallery">
      {tile("cad-bracket", "Sheet-metal bracket", "Multiple flanges with bend reliefs.")}
      {tile("cad-enclosure", "Enclosure cover", "Folded cover with mounting holes.")}
      {tile("cad-enclosure-flat", "Cover, flat pattern", "The same cover unfolded for cutting.")}
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Drawings</p>
    <h2>Parts someone else could make</h2>
    <div class="gallery">
      {tile("cad-pawn-drawing", "Pawn drawing", "Dimensioned elevation for the chess set project.")}
      {tile("cad-pressure-plate-drawing", "Pressure plate drawing", "Section and detail views.")}
      {tile("cad-bracket-drawing", "Bracket drawing", "Flat pattern with bend notes.")}
    </div>
  </div>

  <div class="block">
    <p class="mono kicker">Simulation &amp; housings</p>
    <h2>First studies</h2>
    <div class="gallery">
      {tile("cad-motor-housing", "Motor housing", "Finned housing with a thermal study set up on it (22,542-node mesh).")}
      {tile("cad-pressure-plate", "Pressure plate", "Circular plate with six bosses, drawn above.")}
      {tile("cad-housing", "Housing", "Rounded box with a threaded boss.")}
    </div>
    <p class="figcap" style="margin-top:14px">Simulation here means setting up and meshing studies while learning the tools, not validated engineering analysis.</p>
  </div>
"""
page("cad", "SolidWorks parts & studies", "Self-taught SolidWorks CAD by Maurice Francis: revolved parts, sheet metal, engineering drawings and first simulation studies.",
     "Self-taught CAD from 2024: revolved parts, sheet metal, engineering drawings and my first simulation studies.",
     "Gallery", "live",
     [("Year", "2024"), ("Role", "Solo, self-taught"), ("Tool", "SolidWorks"), ("Output", "Parts, drawings, studies")], cad, og="/media/cad-cover.jpg")


# ---------------- standalone pages ----------------
def standalone(path, title, desc, active, body, canon):
    head = HEAD[:HEAD.index("<main>")]
    head = head.replace("{title} · Maurice Francis", title).replace("{desc}", desc).replace("/projects/{slug}/", canon).replace("{og}", "/media/og.jpg")
    head = head.replace("{header}", HEADER(active))
    tail = '\n' + FOOTER() + '\n<script src="/assets/site.js?v=4"></script>\n</body>\n</html>\n'
    os.makedirs(os.path.dirname(f"{ROOT}/{path}") or ROOT, exist_ok=True)
    open(f"{ROOT}/{path}", "w").write(head + body + tail)


home = """<main>
<section class="hero grid-bg"><div class="wrap">
  <div>
    <h1 class="name">Maurice<br>Francis</h1>
    <p class="tagline">Med student combining engineering and medicine to serve a broader community and advance human wellbeing, whilst forging a new path.</p>
    <div class="btns"><a class="btn solid" href="#projects">See projects</a><a class="btn" href="/resume/">Resume</a><a class="btn" href="https://github.com/Gyungeose">GitHub ↗</a></div>
    <div class="meta mono"><span>Python · DSP · ML</span><span>PhysioNet data</span><span>SolidWorks</span><span>Arduino (learning)</span></div>
  </div>
  <div class="log rv" aria-label="Where the work is">
    <div class="bar mono"><span>Lab log</span><b>Jan 2027</b></div>
    <ol>
      <li class="done"><span class="mono">Done</span><div><b>Streaming ECG pipeline</b><span>Filters, Pan-Tompkins detection, fiducial points, a 7-class beat classifier.</span></div></li>
      <li><span class="mono">Now</span><div><b>R-peak validation on all 48 MIT-BIH records</b><span>Beat-by-beat sensitivity and positive predictivity against the reference labels.</span></div></li>
      <li><span class="mono">Next</span><div><b>Score atrial fibrillation detection</b><span>Episode-level sensitivity and PPV on annotated AF recordings.</span></div></li>
      <li><span class="mono">2028</span><div><b>Medical school</b><span>MD at St. George's University, with this pipeline as the base for a thesis.</span></div></li>
    </ol>
  </div>
</div></section>

<section id="focus"><div class="wrap">
  <div class="sh"><div><p class="mono kicker">What I do</p><h2>Where I spend my build time</h2></div></div>
  <div class="focus rv">
    <div><span class="mono">01</span><h3>Biomedical signal processing</h3><p>Streaming ECG pipeline: separate filter paths for detection and display, Pan-Tompkins QRS detection, HRV and fiducial points.</p></div>
    <div><span class="mono">02</span><h3>Machine learning &amp; validation</h3><p>A beat classifier trained on 279,461 beats, split by record rather than by beat, and reported with its weak spots.</p></div>
    <div><span class="mono">03</span><h3>Embedded hardware</h3><p>A USB flight controller on an ATmega32U4, planned in phases. Next comes a battery-powered single-lead ECG front end.</p></div>
    <div><span class="mono">04</span><h3>CAD &amp; simulation</h3><p>Self-taught SolidWorks: revolved parts, sheet metal, engineering drawings and first thermal and drop-test studies.</p></div>
    <div><span class="mono">05</span><h3>The medical pathway</h3><p>Pre-med at SGU after four and a half years at a family practice front desk. MD from 2028, aiming for cardiac electrophysiology.</p></div>
  </div>
</div></section>

<section id="projects" style="border-top:1px solid var(--rule)"><div class="wrap">
  <div class="sh"><div><p class="mono kicker">Projects</p><h2>Selected work</h2></div><span class="mono" style="color:var(--mute)">Click a project for the write-up</span></div>
  <div class="pgrid">
    <a class="pcard wide rv" href="/projects/ecg/">
      <div class="img"><img src="/media/ecg-monitor.jpg" alt="Live ECG sweep display with detected R-peaks marked" loading="lazy" width="1280" height="680"><span class="pill act mono"><i></i>Active research</span></div>
      <div class="cap"><h3>ECG Signal Processor</h3><span class="yr mono">2026 – now</span></div>
      <p>Real-time filtering, beat detection, beat classification and atrial fibrillation flagging in Python: the first piece of a research plan that runs into medical school. Includes an interactive walkthrough of the detector.</p>
      <span class="go">Read the write-up <span>→</span></span>
    </a>
    <a class="pcard rv" href="/projects/cad/">
      <div class="img" style="background:#fff"><img src="/media/cad-cover.jpg" alt="SolidWorks renders: candlestick, pressure plate, spray nozzle, bracket, pawn, motor housing" loading="lazy" width="1280" height="800"><span class="pill live mono"><i></i>Gallery</span></div>
      <div class="cap"><h3>SolidWorks parts &amp; studies</h3><span class="yr mono">2024</span></div>
      <p>Self-taught CAD: revolved parts, sheet metal, dimensioned drawings and first simulation studies, straight from my own files.</p>
      <span class="go">See the parts <span>→</span></span>
    </a>
    <a class="pcard rv" href="/projects/flight-stick/">
      <div class="img"><img src="/media/flight-placeholder.svg" alt="Placeholder image: photos of the flight stick build are coming" loading="lazy" width="1280" height="800"><span class="pill plan mono"><i></i>Planning</span></div>
      <div class="cap"><h3>Flight Stick Controller</h3><span class="yr mono">2026</span></div>
      <p>A 3D-printed joystick and throttle with custom firmware that Windows sees as a native game controller, planned in five phases.</p>
      <span class="go">Read the plan <span>→</span></span>
    </a>
  </div>
</div></section>
</main>
"""
standalone("index.html", "Maurice Francis · ECG signal processing, CAD & hardware",
           "Projects by Maurice Francis: a real-time ECG signal-processing and arrhythmia-detection pipeline in Python, self-taught SolidWorks CAD, and a DIY USB flight controller in planning.",
           "work", home, "/")

about = """<main>
<section class="hero grid-bg" style="padding-bottom:clamp(40px,5vw,70px)"><div class="wrap" style="display:block">
  <p class="mono kicker">About</p>
  <h1 style="max-width:15em">I'm not actually an engineering major. <em>I do medicine.</em></h1>
</div></section>
<section><div class="wrap">
  <div class="about">
    <div class="prose rv">
      <p>I'm finishing my BS in Pre-Medicine at St. George's University and will matriculate into its MD program in 2028, aiming for cardiac electrophysiology or interventional cardiology.</p>
      <p>I originally set out to study aerospace engineering, and I refuse to enter medicine merely as an end-user of its technology. Pairing a biology- and chemistry-heavy curriculum with hands-on engineering is my quiet revolt against convention: a way to bring together the face of medicine that saves lives in the hospital and the unseen engineering behind it.</p>
    </div>
    <div class="edu rv">
      <h4 class="mono">Education</h4>
      <dl>
        <dt>St. George's University</dt><dd>BS, Pre-Medicine · 2026 – 2027<br>Dean's List, Fall 2026</dd>
        <dt>T.A. Marryshow Community College</dt><dd>Associate's, Natural Sciences · 2023 – 2025<br>Robotics Club, STEM Society, competitive swimming</dd>
      </dl>
      <p style="margin:16px 0 0"><a class="btn" href="/resume/">Full resume →</a></p>
    </div>
  </div>
  <div class="skills rv">
    <div><h4 class="mono">Programming</h4><p>Python; learning Arduino C++</p></div>
    <div><h4 class="mono">Signal processing</h4><p>IIR filter design, QRS detection, HRV, fiducial-point location</p></div>
    <div><h4 class="mono">ML &amp; data</h4><p>scikit-learn, NumPy, SciPy; record-level splits and grouped cross-validation</p></div>
    <div><h4 class="mono">Data sources</h4><p>MIT-BIH, INCART and QT Database (PhysioNet); PTB-XL and Chapman-Shaoxing on deck</p></div>
    <div><h4 class="mono">CAD</h4><p>SolidWorks parts, sheet metal, drawings and basic simulation studies</p></div>
    <div><h4 class="mono">Also</h4><p>Toastmasters; English, some Spanish</p></div>
  </div>
</div></section>
</main>
"""
standalone("about/index.html", "About · Maurice Francis", "About Maurice Francis: pre-med at St. George's University, headed for cardiac electrophysiology, who builds the technology as well as using it.", "about", about, "/about/")


def item(title, org, when, desc=""):
    d = f'<span class="d">{desc}</span>' if desc else ""
    return f'<li><div><b>{title}</b><span class="o">{org}</span>{d}</div><span class="w">{when}</span></li>'


def sec(name, items):
    return f'<section class="rsec"><h2>{name}</h2><ul>{"".join(items)}</ul></section>\n'


resume = '<main><div class="wrap narrow resume">\n'
resume += f'<h1>Maurice Francis</h1>\n<p class="contactline mono"><span>Grenada</span><a href="mailto:{EMAIL}">{EMAIL}</a>' + (f'<a href="{LINKEDIN}">LinkedIn</a>' if LINKEDIN else '') + '<a href="https://github.com/Gyungeose">github.com/Gyungeose</a><a href="https://portfolio.mauricefrancis.com/">portfolio.mauricefrancis.com</a></p>\n'
resume += '<p style="margin:0 0 22px;max-width:40em;color:#3a332c">Pre-medical student building things for the future, and for fun.</p>\n'
resume += '<div class="btns noprint" style="margin-bottom:26px"><button class="btn" onclick="print()">Save as PDF</button></div>\n'
resume += sec("Education", [
    item("St. George's University", "BS, Pre-Medicine · Dean's List, Fall 2026", "2026 – 2027", "Continuing to the MD program in 2028."),
    item("T.A. Marryshow Community College", "Associate's degree, Natural Sciences", "2023 – 2025"),
])
resume += sec("Research &amp; Projects", [
    item('<a href="/projects/ecg/">ECG Signal Processor</a>', "Independent research project", "2026 – now", "Real-time ECG pipeline in Python: filtering, Pan-Tompkins beat detection, fiducial points, a 7-class beat classifier trained on 279,461 beats with record-level splits, and rule-based atrial fibrillation flagging. Groundwork for a planned medical-school thesis on AF detection in Grenadian primary care."),
    item('<a href="/projects/cad/">SolidWorks CAD</a>', "Self-taught", "2024", "Revolved parts, sheet metal, dimensioned drawings and first thermal and drop-test studies; robot design for the FIRST Global Challenge."),
    item('<a href="/projects/flight-stick/">Flight Stick Controller</a>', "Personal hardware project, in planning", "2026", "USB HID joystick and throttle on an ATmega32U4, with SolidWorks CAD and 3D-printed parts, planned in five phases."),
])
resume += sec("Work Experience", [
    item("Store Manager", "Value Health Clinic (Medical Clinic &amp; Store), Grenada", "Mar 2026 – now"),
    item("Medical Receptionist", "Value Health Clinic, Grenada", "Oct 2021 – Mar 2026", "Four and a half years at the front desk of a family practice."),
    item("Administrative Assistant", "WWW Intellectual Property &amp; Corporate Services Inc.", "Aug – Dec 2025"),
])
resume += sec("Leadership &amp; Volunteering", [
    item("Toastmaster", "Toastmasters International", "Jul 2023 – now"),
    item("Youth Advocacy Movement member", "Grenada Planned Parenthood Association", "Sep 2024 – now"),
    item("Robotics Club &amp; STEM Society", "T.A. Marryshow Community College", "2023 – 2025", "Robot design in SolidWorks for the FIRST Global Challenge."),
    item("Competitive swimmer", "Grenfin Swim Club", "Mar 2024 – May 2025"),
    item("Interact Club member", "Rotary-sponsored service club", "Apr 2022 – Jul 2023"),
])
resume += sec("Honors &amp; Awards", [item("Dean's List", "St. George's University", "Fall 2026")])
resume += sec("Skills &amp; Languages", [
    item("Programming &amp; data", "Python (NumPy, SciPy, scikit-learn, PyQt6), Git; learning Arduino C++", ""),
    item("Signal processing", "IIR filter design, QRS detection, HRV, fiducial-point location; PhysioNet databases", ""),
    item("CAD", "SolidWorks parts, sheet metal, drawings and basic simulation studies", ""),
    item("Languages", "English (native), Spanish (limited working proficiency)", ""),
])
resume += '</div></main>\n'
standalone("resume/index.html", "Resume · Maurice Francis", "Resume of Maurice Francis: pre-medical student at St. George's University who builds ECG software, CAD parts and hardware.", "resume", resume, "/resume/")
print("built")
