import { useState } from 'react';
import { CHAPTERS, ALL_QUESTIONS } from './data.js';
import { renderMarkdown } from './markdown.js';

// ─── README VIEWER ────────────────────────────────────────────────────────────
function ReadmeView({ chapter, onBack }) {
  const html = renderMarkdown(chapter.readme);
  return (
    <div className="readme-view">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <div className="readme-header" style={{ borderColor: chapter.color }}>
        <span className="readme-icon">{chapter.icon}</span>
        <div>
          <div className="readme-title">Topic {chapter.id} — {chapter.title}</div>
          <div className="readme-sub">{chapter.subtitle}</div>
        </div>
      </div>
      <div
        className="markdown-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}

// ─── QUIZ ENGINE ──────────────────────────────────────────────────────────────
function QuizEngine({ questions, title, onBack }) {
  const [mode,     setMode]     = useState(null);  // null | 'practice' | 'exam'
  const [cur,      setCur]      = useState(0);
  const [sel,      setSel]      = useState(null);
  const [subm,     setSubm]     = useState(false);
  const [score,    setScore]    = useState(0);
  const [answers,  setAnswers]  = useState([]);
  const [done,     setDone]     = useState(false);
  const [shuffled] = useState(() => [...questions].sort(() => Math.random() - 0.5));

  const q = shuffled[cur];

  const reset = (m) => {
    setMode(m); setCur(0); setSel(null);
    setSubm(false); setScore(0); setAnswers([]); setDone(false);
  };

  const handleSubmit = () => {
    if (sel === null) return;
    const ok = sel === q.ans;
    if (ok) setScore(s => s + 1);
    setAnswers(a => [...a, { sel, ok, q }]);
    setSubm(true);
  };

  const handleNext = () => {
    if (cur + 1 >= shuffled.length) { setDone(true); return; }
    setCur(c => c + 1);
    setSel(null);
    setSubm(false);
  };

  // ── Mode picker ─────────────────────────────────────────────────────────────
  if (!mode) return (
    <div className="quiz-pick">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h2>🎯 {title}</h2>
      <p className="quiz-desc">{questions.length} questions available — choose a mode</p>
      <div className="mode-cards">
        <div className="mode-card" onClick={() => reset('practice')}>
          <div className="mode-icon">⚡</div>
          <div className="mode-title">Practice Mode</div>
          <div className="mode-sub">Instant feedback and explanation after every answer</div>
        </div>
        <div className="mode-card" onClick={() => reset('exam')}>
          <div className="mode-icon">📝</div>
          <div className="mode-title">Exam Mode</div>
          <div className="mode-sub">Answers hidden until the end — simulates a real exam</div>
        </div>
      </div>
    </div>
  );

  // ── Results screen ───────────────────────────────────────────────────────────
  if (done) {
    const pct   = Math.round((score / shuffled.length) * 100);
    const grade = pct >= 80 ? '🏆 Excellent!' : pct >= 60 ? '✅ Good — Keep it up!' : '📚 Review the notes and retry';
    return (
      <div className="results">
        <button className="back-btn" onClick={() => setMode(null)}>← Back to modes</button>
        <div className="result-header">
          <div className="result-score">{score}/{shuffled.length}</div>
          <div className="result-pct">{pct}%</div>
          <div className="result-grade">{grade}</div>
        </div>
        <div className="progress-bar-outer">
          <div
            className="progress-bar-inner"
            style={{
              width: `${pct}%`,
              background: pct >= 80 ? '#22c55e' : pct >= 60 ? '#f59e0b' : '#ef4444',
            }}
          />
        </div>
        <div className="result-list">
          {answers.map((a, i) => (
            <div key={i} className={`result-item ${a.ok ? 'correct' : 'wrong'}`}>
              <span className="result-num">{i + 1}</span>
              <div>
                <div className="result-q">{a.q.q}</div>
                {!a.ok && <div className="result-correct">✓ {a.q.opts[a.q.ans]}</div>}
                <div className="result-exp">{a.q.exp}</div>
              </div>
            </div>
          ))}
        </div>
        <button className="retry-btn" onClick={() => reset(mode)}>🔄 Retry Quiz</button>
      </div>
    );
  }

  // ── Active quiz ──────────────────────────────────────────────────────────────
  const showFB = mode === 'practice' && subm;
  const isOk   = sel === q.ans;
  const pct    = (cur / shuffled.length) * 100;

  return (
    <div className="quiz-active">
      <button className="back-btn" onClick={() => setMode(null)}>← Back to modes</button>

      <div className="quiz-progress-bar">
        <div style={{ width: `${pct}%` }} />
      </div>

      <div className="quiz-meta">
        <span>{mode === 'practice' ? '⚡ Practice' : '📝 Exam'}</span>
        <span>{cur + 1} / {shuffled.length}</span>
        <span>Score: {score}</span>
      </div>

      {q.chapter && (
        <div className="quiz-chapter-tag">
          {q.chapterIcon} {q.chapter}
        </div>
      )}

      <div className="question-card">
        <div className="question-text">Q{cur + 1}. {q.q}</div>

        <div className="options">
          {q.opts.map((opt, i) => {
            let cls = 'option';
            if (sel === i)              cls += ' selected';
            if (showFB && i === q.ans)  cls += ' correct';
            if (showFB && sel === i && !isOk) cls += ' wrong';
            return (
              <button
                key={i}
                className={cls}
                onClick={() => { if (!subm) setSel(i); }}
                disabled={mode === 'practice' && subm}
              >
                <span className="opt-letter">{String.fromCharCode(65 + i)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {showFB && (
          <div className={`feedback ${isOk ? 'fb-correct' : 'fb-wrong'}`}>
            <div className="fb-title">
              {isOk ? '✅ Correct!' : `❌ Incorrect — Correct answer: ${q.opts[q.ans]}`}
            </div>
            <div className="fb-exp">{q.exp}</div>
          </div>
        )}

        {!subm ? (
          <button className="submit-btn" onClick={handleSubmit} disabled={sel === null}>
            Submit Answer
          </button>
        ) : (
          <button className="next-btn" onClick={handleNext}>
            {cur + 1 < shuffled.length ? 'Next Question →' : 'View Results →'}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── CHAPTER VIEW ────────────────────────────────────────────────────────────
function ChapterView({ chapter, onBack, onReadme, onQuiz }) {
  return (
    <div className="chapter-view">
      <button className="back-btn" onClick={onBack}>← All Chapters</button>

      <div
        className="chapter-hero"
        style={{
          background: `linear-gradient(135deg, ${chapter.bg} 0%, #0f172a 100%)`,
          borderColor: chapter.color,
        }}
      >
        <span className="ch-hero-icon">{chapter.icon}</span>
        <div>
          <div
            className="ch-hero-badge"
            style={{ background: chapter.color + '33', color: chapter.color }}
          >
            Topic {chapter.id} · {chapter.badge}
          </div>
          <div className="ch-hero-title">{chapter.title}</div>
          <div className="ch-hero-sub">{chapter.subtitle}</div>
        </div>
      </div>

      <div className="chapter-actions">
        <div className="action-card" onClick={onReadme}>
          <div className="action-icon">📖</div>
          <div className="action-title">README / Notes</div>
          <div className="action-sub">
            Full lecture notes, concepts, code examples, and comparison tables
          </div>
          <button className="action-btn" style={{ background: chapter.color }}>
            Open Notes →
          </button>
        </div>
        <div className="action-card" onClick={onQuiz}>
          <div className="action-icon">🎯</div>
          <div className="action-title">Chapter Quiz</div>
          <div className="action-sub">
            {chapter.questions.length} questions — Practice or Exam mode
          </div>
          <button className="action-btn" style={{ background: chapter.color }}>
            Start Quiz →
          </button>
        </div>
      </div>

      <div className="topic-preview">
        <div className="preview-title">Topics covered in this chapter</div>
        <div className="preview-tags">
          {chapter.sections.map((s, i) => (
            <span key={i} className="preview-tag">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function Home({ onChapter, onReadme, onQuiz, onMixed }) {
  return (
    <div className="home">
      <div className="home-header">
        <div className="home-eyebrow">SECR4483 · Secure Programming</div>
        <h1 className="home-title">Security Learning Hub</h1>
        <p className="home-desc">
          Study notes + interactive MCQ practice for all 6 chapters.
          Open a chapter folder or jump straight into the mixed quiz.
        </p>
      </div>

      {/* Mixed quiz banner */}
      <div className="mixed-card">
        <div>
          <div className="mixed-title">🎲 Mixed Quiz — All Chapters</div>
          <div className="mixed-sub">
            {ALL_QUESTIONS.length} questions drawn randomly from all 6 chapters.
            Tests your full syllabus knowledge.
          </div>
        </div>
        <div className="mixed-btns">
          <button className="mixed-btn primary" onClick={() => onMixed('practice')}>
            Practice All
          </button>
          <button className="mixed-btn outline" onClick={() => onMixed('exam')}>
            Exam All
          </button>
        </div>
      </div>

      {/* Chapter cards */}
      <div className="chapters-grid">
        {CHAPTERS.map(ch => (
          <div
            key={ch.id}
            className="ch-card"
            style={{ '--ch-color': ch.color }}
            onClick={() => onChapter(ch)}
          >
            <div className="ch-card-top">
              <span className="ch-card-icon">{ch.icon}</span>
              <span
                className="ch-card-badge"
                style={{ color: ch.color, background: ch.color + '22' }}
              >
                Topic {ch.id}
              </span>
            </div>
            <div className="ch-card-title">{ch.title}</div>
            <div className="ch-card-sub">{ch.subtitle}</div>
            <div className="ch-card-meta">{ch.questions.length} quiz questions</div>
            <div className="ch-card-actions">
              <button
                className="ch-btn readme-btn"
                onClick={e => { e.stopPropagation(); onReadme(ch); }}
              >
                📖 README
              </button>
              <button
                className="ch-btn quiz-btn"
                style={{ background: ch.color }}
                onClick={e => { e.stopPropagation(); onQuiz(ch); }}
              >
                🎯 Quiz
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="footer-note">
        📚 {CHAPTERS.length} Chapters · {ALL_QUESTIONS.length} Total Questions · Practice + Exam modes
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  // view: 'home' | 'chapter' | 'readme' | 'quiz'
  const [view,         setView]        = useState('home');
  const [activeChapter, setActiveChapter] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizTitle,     setQuizTitle]     = useState('');

  const goHome    = ()   => setView('home');
  const goChapter = (ch) => { setActiveChapter(ch); setView('chapter'); };
  const goReadme  = (ch) => { setActiveChapter(ch); setView('readme'); };
  const goQuiz    = (ch) => {
    setActiveChapter(ch);
    setQuizQuestions(ch.questions);
    setQuizTitle(ch.title);
    setView('quiz');
  };
  const goMixed = () => {
    const shuffled = [...ALL_QUESTIONS].sort(() => Math.random() - 0.5);
    setActiveChapter(null);
    setQuizQuestions(shuffled);
    setQuizTitle('All Chapters — Mixed Quiz');
    setView('quiz');
  };

  return (
    <div className="app">
      {view === 'home' && (
        <Home
          onChapter={goChapter}
          onReadme={goReadme}
          onQuiz={goQuiz}
          onMixed={goMixed}
        />
      )}

      {view === 'chapter' && activeChapter && (
        <ChapterView
          chapter={activeChapter}
          onBack={goHome}
          onReadme={() => goReadme(activeChapter)}
          onQuiz={() => goQuiz(activeChapter)}
        />
      )}

      {view === 'readme' && activeChapter && (
        <ReadmeView
          chapter={activeChapter}
          onBack={() => setView('chapter')}
        />
      )}

      {view === 'quiz' && (
        <QuizEngine
          questions={quizQuestions}
          title={quizTitle}
          onBack={() => activeChapter ? setView('chapter') : goHome()}
        />
      )}
    </div>
  );
}
