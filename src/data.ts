// All site content lives here. Edit this file, not the components.
// TODO markers = things only you know (repo links, real terminal output, email).

export const profile = {
  name: 'Aavishkar Kanani',
  role: 'I build things in C++, Python and Java: engines, simulations, robots and games.',
  github: 'https://github.com/Aavishkar331',
  githubHandle: 'Aavishkar331',
  linkedin: 'https://www.linkedin.com/in/aavishkar-kanani-034853394',
  email: 'aavishkar331@gmail.com',
  resume: '/resume.pdf', // built from resume/resume.tex
  gradYear: '2028',
}

// Summary: words inside [[ ]] get the blur-highlight effect. A blank line starts a new paragraph.
export const summary = `I'm a third-year at [[BITS Pilani, Goa]]. My degree says Electrical and Electronics, but most of my time goes into software: fast [[C++]], [[computer vision]] pipelines, games and simulations, usually built from scratch, because that's how I actually understand things.

At [[AIVID Techvision]] I moved a video analytics pipeline from Python to GPU-resident C++ and took it from [[123 to 270+ FPS]], then got it running on a Jetson Orin NX at 25 W. Outside work I'm a [[Codeforces Specialist]], I won a prize at [[MLH Hacktoberfest Hack Day]] in Goa, and I'm the game developer at DevSoc.`

export type TermLine = { cmd?: string; out?: string }

export type Project = {
  slug: string
  title: string
  tagline: string
  year: string
  stack: string[]
  cover?: string // e.g. '/covers/calculator.webp' (put file in public/covers)
  hue: number // fallback cover colour until you add a screenshot
  problem: string
  built: string[]
  hard: string
  links: { code?: string; live?: string }
  terminal: TermLine[] // TODO: replace sample output with your real run
  demo?: string // video in public/demos, plays inside the terminal after the commands
}

export const projects: Project[] = [
  {
    slug: 'graphing-calculator',
    title: 'Graphing Calculator',
    tagline: 'Desmos-style plotter in C++ that runs in the browser',
    year: '2026',
    stack: ['C++', 'raylib', 'WebAssembly', 'exprtk'],
    hue: 18,
    problem: 'Plot any typed equation, including implicit curves like x² + y² = 25, smoothly and in the browser.',
    built: [
      'Expression parsing and evaluation with exprtk',
      'Implicit curve rendering using signed distance fields',
      'Compiled to WebAssembly with Emscripten so it runs on the web',
    ],
    hard: 'Implicit curves have no y = f(x) form, so every pixel has to be judged by distance to the curve without the frame rate dying.',
    links: { code: 'https://github.com/Aavishkar331/Desmos-clone', live: 'https://aavishkar331.github.io/Desmos-clone/' },
    cover: '/covers/graphing-calculator.png',
    demo: '/demos/graphing-calculator.mp4',
    terminal: [
      { cmd: 'source ~/emsdk/emsdk_env.sh' },
      { cmd: 'make PLATFORM=PLATFORM_WEB -B' },
      { out: 'raylib library generated (libraylib.web.a)!' },
      { cmd: 'em++ Expression.cpp Grid.cpp Cam.cpp Graph.cpp EquationPanel.cpp App.cpp -o index.html' },
      { cmd: 'emrun index.html' },
      { out: 'Now listening at http://0.0.0.0:6931/' },
      { out: 'Opening in existing browser session.' },
    ],
  },
  {
    slug: 'robot-platoon',
    title: 'Robot Platoon',
    tagline: 'TurtleBot3 robots that follow each other with LiDAR',
    year: '2026',
    stack: ['ROS2', 'Python', 'LiDAR', 'TurtleBot3'],
    cover: '/covers/robot-platoon.webp',
    hue: 200,
    problem: 'Make a chain of robots follow the leader at a fixed gap using only onboard LiDAR.',
    built: [
      'LiDAR-based detection of the robot ahead',
      'PID speed control and pure-pursuit steering; held the gap within ±5 cm for 81% of the run',
      'ROS2 Humble on the robot, Jazzy on the laptop',
    ],
    hard: 'Keeping the gap steady on real hardware where scans are noisy and the leader keeps turning.',
    links: { code: 'https://github.com/Aavishkar331/robot-platoon' },
    demo: '/demos/robot-platoon.mp4',
    terminal: [
      { cmd: 'ros2 launch turtlebot3_bringup robot.launch.py' },
      { out: '[INFO] [robot_state_publisher]: Robot initialized' },
      { cmd: 'ros2 run platoon follower' },
      { out: '[INFO] [follower]: tracking leader' },
    ],
  },
  {
    slug: 'signal-analyzer',
    title: 'Audio Signal Analyzer',
    tagline: 'MATLAB app that shows what frequencies are in a sound and filters them live',
    year: '2026',
    stack: ['MATLAB', 'App Designer', 'Signal Processing', 'matlab.unittest', 'GitHub Actions'],
    cover: '/covers/signal-analyzer.webp',
    hue: 30,
    problem: 'Load any WAV file, see its frequency spectrum, cut frequencies with a filter and hear the difference right away.',
    built: [
      'One-sided FFT with correct amplitude scaling, so a sine of amplitude A shows a peak of exactly A',
      '4th order Butterworth low/high/band pass filters with zero-phase filtfilt',
      'App Designer UI: before/after time and spectrum plots, cutoff slider, play/pause/resume',
      'Unit tests with matlab.unittest, run on every push by GitHub Actions',
    ],
    hard: 'Getting the numbers right: FFT bin to Hz mapping, the 2/N scaling, and butter wanting cutoffs normalised to fs/2. A wrong normalisation put the tone right on the cutoff and halved it, which the tests caught.',
    links: { code: 'https://github.com/Aavishkar331/matlab-signal-analyzer' },
    terminal: [
      { cmd: 'git clone https://github.com/Aavishkar331/matlab-signal-analyzer' },
      { cmd: 'matlab -batch "addpath(genpath(pwd)); runtests(\'SignalTests\')"' },
      { out: 'Running SignalTests' },
      { out: '...' },
      { out: 'Done SignalTests' },
      { out: '✓ 3 Passed, 0 Failed, 0 Incomplete' },
      { cmd: 'matlab -r "SignalAnalyzer"' },
    ],
  },
  {
    slug: 'doodle-quest',
    title: 'Doodle Quest',
    tagline: 'Doodle a level on an iPad, then play it',
    year: '2026',
    stack: ['Gemma 4', 'Matter.js', 'FastAPI', 'JavaScript'],
    cover: '/covers/doodle-quest.webp',
    hue: 330,
    problem: 'Turn rough hand drawings into a playable platformer level.',
    built: [
      'Gemma 4 decides what each doodle is and how it behaves',
      'Labelled shapes become Matter.js physics bodies',
      'Built solo at MLH Hacktoberfest Hack Day, Goa',
    ],
    hard: 'Getting a vision model to return clean, consistent geometry from messy sketches.',
    links: { code: 'https://github.com/Aavishkar331/doodle-quest' },
    demo: '/demos/doodle-quest.mp4',
    terminal: [
      { cmd: 'pip install -r requirements.txt' },
      { out: 'Successfully installed fastapi-0.167.0 uvicorn-0.56.0 google-genai-3.9.0 ...' },
      { cmd: 'python -m uvicorn server:app --host 0.0.0.0 --port 8000' },
      { out: 'INFO:     Started server process [72972]' },
      { out: 'INFO:     Application startup complete.' },
      { out: 'INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)' },
      { out: 'INFO:     192.168.29.54:64102 - "POST /classify HTTP/1.1" 200 OK' },
      { out: 'INFO:     192.168.29.54:64104 - "POST /level HTTP/1.1" 200 OK' },
    ],
  },
  {
    slug: 'rh-explorer',
    title: 'RH Proof Explorer',
    tagline: 'An interactive map of the 17M-line Lean proof of the Riemann Hypothesis',
    year: '2026',
    stack: ['Lean 4', 'Python', 'NumPy', 'GitHub Actions'],
    cover: '/covers/rh-explorer.webp',
    hue: 260,
    problem: 'A 17M-line Lean proof is impossible to read file by file. Show which results actually carry it, starting from the main theorems.',
    built: [
      'Dependency graph from Lean\'s compiled proof terms (exact) or from source parsing (by name)',
      'Dominator analysis to find the results the whole proof depends on',
      'Main-line outline with plain-English summaries, search, and a page per declaration',
    ],
    hard: 'The exact build cache is ~5 GB. A streaming script unpacks the .olean archive in batches so it runs on a free GitHub Actions runner.',
    links: { code: 'https://github.com/Aavishkar331/riemann-hypothesis-explorer', live: 'https://aavishkar331.github.io/riemann-hypothesis-explorer/' },
    demo: '/demos/rh-explorer.mp4',
    terminal: [
      { cmd: 'python3 indexer/index_lean.py' },
      { cmd: 'python3 indexer/build_site_data.py' },
      { cmd: 'cd docs && python3 -m http.server' },
    ],
  },
  {
    slug: 'physics-engine',
    title: '2D Physics Engine',
    tagline: 'Impulse-based rigid bodies in C++17, 7,000 at 60 FPS',
    year: '2025',
    stack: ['C++17', 'raylib', 'Spatial grid'],
    cover: '/covers/physics-engine.webp',
    hue: 140,
    problem: 'Simulate thousands of colliding bodies in real time without objects jittering, sinking or tunnelling through walls.',
    built: [
      'Circle-circle and circle-segment collision, restitution, positional correction and an iterative solver for stable stacking',
      'Uniform-grid broad phase instead of O(n²) pair checks: up to 50x faster per step, 60 FPS limit from ~1,000 to ~7,000 bodies',
      'Fixed 120 Hz timestep with an accumulator and adaptive sub-stepping',
    ],
    hard: 'Proving the grid was right: it is verified pair-for-pair against the naive O(n²) path.',
    links: { code: 'https://github.com/Aavishkar331/physics-engine' },
    demo: '/demos/physics-engine.mp4',
    terminal: [
      { cmd: 'cmake -S . -B build -DCMAKE_BUILD_TYPE=Release' },
      { out: '-- Build files have been written to: build' },
      { cmd: 'cmake --build build -j' },
      { out: '[ 66%] Built target physics' },
      { out: '[100%] Built target engine' },
      { cmd: './build/engine' },
      { out: 'INFO: Initializing raylib 5.6-dev' },
      { out: 'INFO:     > Screen size:  800 x 800' },
      { out: 'INFO: TIMER: Target time per frame: 16.667 milliseconds' },
    ],
  },
  {
    slug: 'candidate-triage',
    title: 'Candidate Triage',
    tagline: 'C++ REST backend for filtering and ranking candidates',
    year: '2026',
    stack: ['C++17', 'SQLite', 'React', 'TypeScript'],
    cover: '/covers/candidate-triage.webp',
    hue: 290,
    problem: 'Filter, tag and shortlist candidates fast, and find people by meaning, not just keywords.',
    built: [
      'REST backend in C++17 with cpp-httplib, the SQLite C API (prepared statements) and CMake; React + TypeScript frontend',
      'Skill-overlap ranking with an inverted index: per-query cost from O(N) to O(k·m), std::partial_sort for the top 50',
      'Semantic search over notes with Gemini embeddings and cosine similarity in C++',
    ],
    hard: 'Keeping queries fast: embeddings are precomputed on a background thread so search never waits on the API.',
    links: { code: 'https://github.com/Aavishkar331/Recruitment-Search' },
    demo: '/demos/candidate-triage.mp4',
    terminal: [
      { cmd: 'cmake -B build && cmake --build build --parallel 4' },
      { out: '[ 20%] Built target sqlite3_bundled' },
      { out: '[ 90%] Built target seed' },
      { out: '[100%] Built target server' },
      { cmd: './build/seed build/candidates.db ../data/candidates.json' },
      { out: 'Seeded 48 candidates.' },
      { cmd: 'cd build && ./server' },
      { out: 'Server on http://localhost:4000' },
      { cmd: 'cd ../../client && npm run dev' },
      { out: 'VITE v4.5.14  ready in 132 ms' },
    ],
  },
  {
    slug: 'equity-engine',
    title: 'EquityEngine',
    tagline: 'Monte Carlo poker equity calculator',
    year: '2025',
    stack: ['C++', 'Monte Carlo'],
    cover: '/covers/equity-engine.webp',
    hue: 50,
    problem: 'Estimate how often a poker hand wins against others before all cards are out.',
    built: ['Fast hand evaluator', 'Monte Carlo simulation of the remaining cards'],
    hard: 'Making the hand evaluator fast enough to run huge numbers of simulations.',
    links: { code: 'https://github.com/Aavishkar331/Montecarlo-poker-ai', live: 'https://aavishkar331.github.io/Montecarlo-poker-ai/' },
    demo: '/demos/equity-engine.mp4',
    terminal: [
      { cmd: 'source ~/emsdk/emsdk_env.sh' },
      { cmd: 'make web-raylib' },
      { out: 'raylib library generated (libraylib.web.a)!' },
      { cmd: 'make web' },
      { out: 'emcc -std=c++17 -Os -DPLATFORM_WEB main.cpp Card.cpp Deck.cpp Hand.cpp HandEvaluator.cpp ...' },
      { out: '   Player.cpp Table.cpp Bot.cpp MonteCarlo.cpp GameLoop.cpp Renderer.cpp -o web/poker.html' },
    ],
  },
]

export const moreProjects = [
  { title: 'Virtual Drumset', note: 'ESP32 + IMU sticks over ESP-NOW' },
  { title: 'Stock Screener', note: 'Flask, BeautifulSoup, Google Sheets, email alerts', href: 'https://github.com/Aavishkar331/Stock-Scraper-tool' },
  { title: 'Codeforces Contest Analyzer', note: 'FastAPI + SQLite' },
  { title: 'Tetris', note: 'C++ and raylib, runs in the browser', href: 'https://github.com/Aavishkar331/Tetris-clone' },
]
