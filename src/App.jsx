import React, { useMemo, useState } from "react";
import {
  ArrowRight, Atom, BrainCircuit, Boxes, ChartNoAxesCombined,
  ChevronDown, CircleHelp, Compass, Database, Github,
  Layers3, Menu, Play, Sparkles, Target, Code2, Zap, X
} from "lucide-react";

const algorithms = [
  {
    name: "Linear Regression",
    type: "Supervised",
    tag: "Prediction",
    detail: "Learn how a model estimates a continuous value by fitting a line to observed data.",
    color: "violet",
    score: "Beginner"
  },
  {
    name: "Decision Tree",
    type: "Supervised",
    tag: "Classification",
    detail: "Explore a sequence of feature-based decisions that leads to a prediction.",
    color: "cyan",
    score: "Beginner"
  },
  {
    name: "K-Means Clustering",
    type: "Unsupervised",
    tag: "Clustering",
    detail: "Discover groups in unlabeled data by assigning points to nearby centroids.",
    color: "pink",
    score: "Intermediate"
  },
  {
    name: "Random Forest",
    type: "Supervised",
    tag: "Ensemble",
    detail: "Combine many decision trees to make more stable predictions.",
    color: "amber",
    score: "Intermediate"
  },
  {
    name: "K-Nearest Neighbors",
    type: "Supervised",
    tag: "Classification",
    detail: "Predict a new point using the labels of its closest neighbors.",
    color: "green",
    score: "Beginner"
  },
  {
    name: "Principal Component Analysis",
    type: "Unsupervised",
    tag: "Dimensionality",
    detail: "Compress complex data while preserving as much variation as possible.",
    color: "blue",
    score: "Advanced"
  }
];

const lessons = [
  ["01", "Foundations of ML", "Understand data, features, labels and model learning.", "12 min"],
  ["02", "Learning with labels", "Explore regression and classification tasks.", "18 min"],
  ["03", "Finding hidden structure", "Discover clusters and patterns in unlabeled data.", "16 min"],
  ["04", "Evaluating a model", "Learn accuracy, precision, recall and overfitting.", "20 min"]
];

function ScatterPlot({ clusters = false }) {
  const points = useMemo(() =>
    Array.from({ length: 58 }, (_, i) => {
      const group = i % 3;

      const centers = clusters
        ? [[28, 29], [70, 30], [52, 72]]
        : [[25, 30], [72, 68], [48, 48]];

      const [cx, cy] = centers[group];

      const x = Math.max(
        5,
        Math.min(95, cx + Math.sin(i * 12.9) * (clusters ? 12 : 28) + Math.cos(i * 4.1) * 7)
      );

      const y = Math.max(
        5,
        Math.min(95, cy + Math.cos(i * 8.2) * (clusters ? 12 : 24) + Math.sin(i * 3.7) * 8)
      );

      return { x, y, group };
    }),
    [clusters]
  );

  const colors = ["#a78bfa", "#52d6e8", "#fb8bc8"];

  return (
    <svg viewBox="0 0 100 100" className="scatter">
      {[20, 40, 60, 80].map(v => (
        <g key={v}>
          <line x1={v} y1="5" x2={v} y2="95" className="gridline" />
          <line x1="5" y1={v} x2="95" y2={v} className="gridline" />
        </g>
      ))}

      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="1.35"
          fill={colors[p.group]}
          opacity=".9"
        />
      ))}
    </svg>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [filter, setFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizChoice, setQuizChoice] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [clusters, setClusters] = useState(true);

  const filtered = algorithms.filter(
    a => filter === "All" || a.type === filter
  );

  const nav = ["Overview", "Explore ML", "Learning Path", "Playground"];

  const goTo = (name) => {
    setActive(name);
    setMenuOpen(false);

    document
      .getElementById(name.toLowerCase().replaceAll(" ", "-"))
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app-shell">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">

        <a className="brand" href="#top">
          <span className="brand-mark">
            <Atom size={21} />
          </span>

          <span>
            spatial<span className="brand-light">.ml</span>
            <small>ATELIER</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(n => (
            <button
              key={n}
              className={active === n ? "nav-link active" : "nav-link"}
              onClick={() => goTo(n)}
            >
              {n}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <a
            className="github-link"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

      </header>

      <main id="top">

        <section className="hero section-wrap" id="overview">

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="pulse-dot" />
              AN INTERACTIVE SPACE FOR MACHINE LEARNING
            </div>

            <h1>
              Make sense of
              <br />
              <span className="gradient-text">
                intelligent systems.
              </span>
            </h1>

            <p className="hero-lead">
              A visual atelier for exploring machine learning —
              from the first data point to models that reveal patterns,
              make predictions, and power decisions.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => goTo("Explore ML")}
              >
                Explore the atelier <ArrowRight size={17} />
              </button>

              <button
                className="secondary-btn"
                onClick={() => goTo("Learning Path")}
              >
                <Play size={15} /> Start learning
              </button>
            </div>

            <div className="hero-meta">
              <span><Sparkles size={14} /> Learn by visualizing</span>
              <span><Layers3 size={14} /> Concepts to applications</span>
            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-orbit orbit-a" />
            <div className="visual-orbit orbit-b" />

            <div className="visual-core">
              <BrainCircuit size={54} />
              <span>ML</span>
            </div>

            <div className="float-card float-top">
              <span className="mini-icon purple">
                <ChartNoAxesCombined size={15} />
              </span>
              <span>
                <b>Pattern detected</b>
                <small>Model insight · 98.2%</small>
              </span>
            </div>

            <div className="float-card float-bottom">
              <span className="mini-icon cyan">
                <Database size={15} />
              </span>
              <span>
                <b>Data space</b>
                <small>Features · Labels · Models</small>
              </span>
            </div>

            <div className="orbit-node node-one" />
            <div className="orbit-node node-two" />
            <div className="orbit-node node-three" />

            <div className="visual-caption">
              FIG 01 — LEARNING IN MULTIDIMENSIONAL SPACE
            </div>

          </div>

        </section>

        <section className="stats-strip section-wrap">
          <div><strong>06</strong><span>Core algorithms</span></div>
          <div><strong>04</strong><span>Guided learning modules</span></div>
          <div><strong>02</strong><span>Learning approaches</span></div>
          <div><strong>∞</strong><span>Patterns to discover</span></div>
        </section>

        <section className="section-wrap explore-section" id="explore-ml">

          <div className="section-heading">
            <div>
              <div className="eyebrow">THE ALGORITHM LIBRARY</div>
              <h2>
                Explore the building blocks
                <span className="gradient-text">.</span>
              </h2>
              <p>Meet the methods that help machines learn from data.</p>
            </div>

            <div className="filter-tabs">
              {["All", "Supervised", "Unsupervised"].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={filter === f ? "filter active" : "filter"}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="algorithm-grid">
            {filtered.map((a, i) => (
              <article className="algorithm-card" key={a.name}>

                <div className="card-top">
                  <span className={`algorithm-icon ${a.color}`}>
                    <BrainCircuit size={20} />
                  </span>
                  <span className="card-index">0{i + 1}</span>
                </div>

                <span className="card-tag">
                  {a.type} / {a.tag}
                </span>

                <h3>{a.name}</h3>
                <p>{a.detail}</p>

                <div className="card-bottom">
                  <span>{a.score}</span>
                  <button
                    onClick={() => {
                      setActive("Playground");
                      goTo("Playground");
                    }}
                    aria-label={`Explore ${a.name}`}
                  >
                    <ArrowRight size={17} />
                  </button>
                </div>

              </article>
            ))}
          </div>

        </section>

        <section className="learning-section" id="learning-path">
          <div className="section-wrap learning-layout">

            <div className="learning-intro">
              <div className="eyebrow">A CLEAR PATH FORWARD</div>

              <h2>
                Build understanding,
                <br />
                <span className="gradient-text">
                  one concept at a time.
                </span>
              </h2>

              <p>
                Start with the essentials, connect ideas, then explore
                how models are evaluated in real applications.
              </p>

              <div className="learning-note">
                <Compass size={18} />
                <span>
                  <b>Designed for curious beginners</b>
                  <small>Move through the modules at your own pace.</small>
                </span>
              </div>
            </div>

            <div className="lesson-list">
              {lessons.map(([n, title, desc, time]) => (
                <div className="lesson-row" key={n}>
                  <span className="lesson-number">{n}</span>

                  <div className="lesson-info">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>

                  <span className="lesson-time">{time}</span>
                  <ChevronDown size={16} />
                </div>
              ))}
            </div>

          </div>
        </section>

        <section className="section-wrap playground-section" id="playground">

          <div className="section-heading">
            <div>
              <div className="eyebrow">VISUAL LAB / 001</div>
              <h2>
                See how data finds its shape
                <span className="gradient-text">.</span>
              </h2>
              <p>
                Switch the view to explore how clustering can reveal
                groups in a dataset.
              </p>
            </div>

            <span className="lab-badge">
              <span className="pulse-dot" /> LIVE DEMO
            </span>
          </div>

          <div className="playground-card">

            <div className="plot-panel">

              <div className="plot-header">
                <span><span className="plot-dot" /> DATA DISTRIBUTION</span>
                <span>2D FEATURE SPACE</span>
              </div>

              <ScatterPlot clusters={clusters} />

              <div className="axis-labels">
                <span>FEATURE 01 →</span>
                <span>↑ FEATURE 02</span>
              </div>

            </div>

            <div className="plot-controls">

              <div className="control-icon">
                <Boxes size={22} />
              </div>

              <h3>K-Means clustering</h3>

              <p>
                Clustering is an unsupervised learning technique.
                It groups data points based on similarity,
                without needing pre-existing labels.
              </p>

              <div className="control-divider" />

              <label className="toggle-label">
                Visualization mode
                <span>{clusters ? "Clustered" : "Raw data"}</span>
              </label>

              <button
                className="mode-toggle"
                onClick={() => setClusters(!clusters)}
              >
                <span className={clusters ? "toggle-knob on" : "toggle-knob"} />
                {clusters
                  ? "Show cluster-like groups"
                  : "Show alternate distribution"}
              </button>

              <div className="legend">
                <span><i className="legend-violet" /> Group A</span>
                <span><i className="legend-cyan" /> Group B</span>
                <span><i className="legend-pink" /> Group C</span>
              </div>

              <small className="demo-disclaimer">
                Illustrative visualization — not a trained model output.
              </small>

            </div>
          </div>
        </section>

        <section className="quiz-section">
          <div className="section-wrap quiz-layout">

            <div>
              <div className="eyebrow">CHECK YOUR UNDERSTANDING</div>
              <h2>
                A quick question
                <span className="gradient-text">.</span>
              </h2>
              <p>Test one of the key ideas from the learning path.</p>
            </div>

            <div className="quiz-card">

              <div className="quiz-label">
                <CircleHelp size={16} />
                KNOWLEDGE CHECK
                <span>01 / 01</span>
              </div>

              <h3>
                Which type of machine learning uses data without
                predefined labels to discover hidden groups?
              </h3>

              <div className="quiz-options">
                {[
                  "Supervised learning",
                  "Unsupervised learning",
                  "Reinforcement learning"
                ].map(v => (
                  <button
                    key={v}
                    className={
                      quizChoice === v
                        ? "quiz-option chosen"
                        : "quiz-option"
                    }
                    onClick={() => {
                      setQuizChoice(v);
                      setShowAnswer(false);
                    }}
                  >
                    <span className="option-radio" />
                    {v}
                  </button>
                ))}
              </div>

              <div className="quiz-footer">
                <button
                  className="primary-btn"
                  disabled={!quizChoice}
                  onClick={() => setShowAnswer(true)}
                >
                  Check answer <ArrowRight size={16} />
                </button>

                {showAnswer && (
                  <span
                    className={
                      quizChoice === "Unsupervised learning"
                        ? "correct"
                        : "incorrect"
                    }
                  >
                    {quizChoice === "Unsupervised learning"
                      ? "Correct! You got it."
                      : "Not quite — try again."}
                  </span>
                )}
              </div>

            </div>
          </div>
        </section>

        <section className="closing section-wrap">

          <div className="closing-glow" />

          <div className="eyebrow">
            YOUR NEXT DISCOVERY STARTS HERE
          </div>

          <h2>
            Curiosity is the first
            <br />
            <span className="gradient-text">
              step in every model.
            </span>
          </h2>

          <p>
            Explore the concepts. Experiment with the patterns.
            Build your understanding of machine learning.
          </p>

          <button
            className="primary-btn"
            onClick={() => goTo("Explore ML")}
          >
            Return to the library <ArrowRight size={17} />
          </button>

        </section>

      </main>

      <footer className="footer">

        <a className="brand" href="#top">
          <span className="brand-mark"><Atom size={18} /></span>
          <span>
            spatial<span className="brand-light">.ml</span>
            <small>ATELIER</small>
          </span>
        </a>

        <span>Designed for exploration · Built for learning</span>
        <span>© {new Date().getFullYear()} Spatial ML Atelier</span>

      </footer>

    </div>
  );
}

export default App;
