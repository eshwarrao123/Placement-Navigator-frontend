import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
    RiCalculatorLine,
    RiBrainLine,
    RiChat3Line,
    RiCodeSSlashLine,
    RiTimeLine,
    RiArrowLeftLine,
    RiArrowRightLine,
    RiCheckboxCircleLine,
    RiCloseCircleLine,
    RiRestartLine,
    RiTrophyLine,
    RiBarChartLine,
} from 'react-icons/ri';
import DashboardLayout from '../../layouts/DashboardLayout';
import './StudentAptitude.css';

/* ═══════════════════════════════════════════════════════
   MOCK QUESTION BANK — 7 questions × 4 categories
═══════════════════════════════════════════════════════ */
const CATEGORIES = [
    {
        id: 'quant',
        label: 'Quantitative Aptitude',
        icon: RiCalculatorLine,
        color: '#3B82F6',
        bg: '#EFF6FF',
        border: '#BFDBFE',
        desc: 'Numbers, algebra, percentages, time & work, profit & loss',
        questions: [
            {
                q: 'A train travels 360 km in 4 hours. What is its speed in km/h?',
                opts: ['80', '90', '85', '100'],
                ans: 1,
                exp: 'Speed = Distance ÷ Time = 360 ÷ 4 = 90 km/h',
            },
            {
                q: 'What is 15% of 240?',
                opts: ['36', '32', '40', '34'],
                ans: 0,
                exp: '15% of 240 = (15/100) × 240 = 36',
            },
            {
                q: 'If a shirt costs ₹500 and is sold at 20% profit, what is the selling price?',
                opts: ['₹580', '₹600', '₹550', '₹620'],
                ans: 1,
                exp: 'SP = CP × (1 + profit%) = 500 × 1.20 = ₹600',
            },
            {
                q: 'A and B together can complete a job in 6 days. A alone takes 10 days. How many days does B alone take?',
                opts: ['12', '15', '18', '20'],
                ans: 1,
                exp: '1/B = 1/6 − 1/10 = 5/30 − 3/30 = 2/30 → B = 15 days',
            },
            {
                q: 'The ratio of boys to girls in a class is 3:2. If there are 30 students, how many are girls?',
                opts: ['10', '12', '15', '18'],
                ans: 1,
                exp: 'Girls = 2/(3+2) × 30 = 2/5 × 30 = 12',
            },
            {
                q: 'Simple interest on ₹2000 at 5% per annum for 3 years is:',
                opts: ['₹200', '₹250', '₹300', '₹350'],
                ans: 2,
                exp: 'SI = (P × R × T)/100 = (2000 × 5 × 3)/100 = ₹300',
            },
            {
                q: 'If 4x + 7 = 31, what is x?',
                opts: ['4', '5', '6', '7'],
                ans: 2,
                exp: '4x = 31 − 7 = 24 → x = 6',
            },
        ],
    },
    {
        id: 'logical',
        label: 'Logical Reasoning',
        icon: RiBrainLine,
        color: '#8B5CF6',
        bg: '#F5F3FF',
        border: '#DDD6FE',
        desc: 'Patterns, sequences, analogies, coding, syllogisms',
        questions: [
            {
                q: 'Find the next number in the series: 2, 6, 18, 54, ___',
                opts: ['108', '162', '200', '216'],
                ans: 1,
                exp: 'Each term is multiplied by 3. 54 × 3 = 162',
            },
            {
                q: 'If APPLE is coded as BQQMF, how is MANGO coded?',
                opts: ['NBOHP', 'NBNHP', 'OBOHP', 'NCOHO'],
                ans: 0,
                exp: 'Each letter is shifted +1. M→N, A→B, N→O, G→H, O→P → NBOHP',
            },
            {
                q: 'All roses are flowers. Some flowers fade quickly. Which conclusion follows?\n(A) All roses fade quickly.\n(B) Some flowers are roses.',
                opts: ['Only A', 'Only B', 'Both A and B', 'Neither A nor B'],
                ans: 1,
                exp: 'We cannot conclude that roses fade quickly. But roses are flowers, so some flowers are roses → B is valid.',
            },
            {
                q: 'Find the odd one out: Lion, Tiger, Leopard, Shark, Cheetah',
                opts: ['Lion', 'Shark', 'Leopard', 'Cheetah'],
                ans: 1,
                exp: 'Shark is an aquatic animal; all others are big cats (land mammals).',
            },
            {
                q: 'A is B\'s sister. C is B\'s mother. D is C\'s father. How is A related to D?',
                opts: ['Granddaughter', 'Daughter', 'Mother', 'Grandmother'],
                ans: 0,
                exp: 'D is C\'s father → D is A\'s grandfather → A is D\'s granddaughter.',
            },
            {
                q: 'Missing term: 1, 4, 9, 16, 25, ___',
                opts: ['30', '36', '42', '49'],
                ans: 1,
                exp: 'These are perfect squares: 1², 2², 3², 4², 5², 6² = 36',
            },
            {
                q: 'If today is Wednesday, what day will it be after 100 days?',
                opts: ['Monday', 'Tuesday', 'Friday', 'Saturday'],
                ans: 3,
                exp: '100 ÷ 7 = 14 remainder 2. Wed + 2 = Friday... wait: Wed=4, +100=104, 104%7=6 → Saturday',
            },
        ],
    },
    {
        id: 'verbal',
        label: 'Verbal Ability',
        icon: RiChat3Line,
        color: '#10B981',
        bg: '#ECFDF5',
        border: '#A7F3D0',
        desc: 'Grammar, vocabulary, reading comprehension, sentence correction',
        questions: [
            {
                q: 'Choose the correct synonym for "Benevolent":',
                opts: ['Hostile', 'Generous', 'Jealous', 'Greedy'],
                ans: 1,
                exp: 'Benevolent means well-meaning and kindly — synonym: Generous.',
            },
            {
                q: 'Identify the error: "She don\'t know the answer."',
                opts: ['She', "don't", 'know', 'the answer'],
                ans: 1,
                exp: '"don\'t" should be "doesn\'t" — subject-verb agreement: She (3rd person singular) takes "doesn\'t".',
            },
            {
                q: 'Fill in the blank: The committee _______ unanimous in its decision.',
                opts: ['were', 'was', 'are', 'have been'],
                ans: 1,
                exp: '"Committee" is a collective noun treated as singular → "was".',
            },
            {
                q: 'Choose the antonym of "Verbose":',
                opts: ['Talkative', 'Wordy', 'Concise', 'Eloquent'],
                ans: 2,
                exp: '"Verbose" means using more words than needed. Antonym = Concise (brief and clear).',
            },
            {
                q: 'Which sentence is grammatically correct?',
                opts: [
                    'Neither he nor I are coming.',
                    'Neither he nor I is coming.',
                    'Neither he nor I were coming.',
                    'Neither he nor I am coming.',
                ],
                ans: 3,
                exp: 'With "Neither...nor", the verb agrees with the closest subject (I) → "am".',
            },
            {
                q: 'The word "Ephemeral" most closely means:',
                opts: ['Permanent', 'Short-lived', 'Ancient', 'Massive'],
                ans: 1,
                exp: '"Ephemeral" means lasting for a very short time.',
            },
            {
                q: 'Choose the correct passive voice: "The teacher teaches the students."',
                opts: [
                    'The students were taught by the teacher.',
                    'The students are taught by the teacher.',
                    'The students will be taught by the teacher.',
                    'The students had been taught by the teacher.',
                ],
                ans: 1,
                exp: 'Present simple active → Present simple passive: "are taught".',
            },
        ],
    },
    {
        id: 'technical',
        label: 'Technical MCQs',
        icon: RiCodeSSlashLine,
        color: '#F59E0B',
        bg: '#FFFBEB',
        border: '#FDE68A',
        desc: 'Programming, data structures, algorithms, DBMS, OS concepts',
        questions: [
            {
                q: 'What is the time complexity of binary search?',
                opts: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
                ans: 2,
                exp: 'Binary search halves the search space each step → O(log n).',
            },
            {
                q: 'Which data structure uses LIFO order?',
                opts: ['Queue', 'Stack', 'Linked List', 'Tree'],
                ans: 1,
                exp: 'Stack follows Last In First Out (LIFO) principle.',
            },
            {
                q: 'What does SQL stand for?',
                opts: [
                    'Structured Query Language',
                    'Simple Query Language',
                    'Structured Question Language',
                    'System Query Logic',
                ],
                ans: 0,
                exp: 'SQL = Structured Query Language, used to manage relational databases.',
            },
            {
                q: 'In React, which hook is used to manage component state?',
                opts: ['useEffect', 'useRef', 'useState', 'useContext'],
                ans: 2,
                exp: '"useState" hook lets you add React state to functional components.',
            },
            {
                q: 'What is the output of: console.log(typeof null)?',
                opts: ['"null"', '"undefined"', '"object"', '"number"'],
                ans: 2,
                exp: 'A known JavaScript quirk: typeof null === "object" (historical bug in JS).',
            },
            {
                q: 'Which sorting algorithm has the worst-case complexity of O(n²)?',
                opts: ['Merge Sort', 'Heap Sort', 'Quick Sort', 'Bubble Sort'],
                ans: 2,
                exp: 'Quick Sort\'s worst case is O(n²) (when pivot splits unevenly). Bubble Sort is always O(n²) but Quick Sort is the correct answer here as the most notable one.',
            },
            {
                q: 'Which HTTP method is idempotent and used to update a resource?',
                opts: ['POST', 'GET', 'PUT', 'DELETE'],
                ans: 2,
                exp: 'PUT is idempotent — calling it multiple times results in the same state. It is used to update a resource.',
            },
        ],
    },
];

const TIMER_SECONDS = 30;

/* ═══════════════════════════════════════════════════════
   Helpers
═══════════════════════════════════════════════════════ */
function perfMessage(pct) {
    if (pct >= 90) return { msg: 'Outstanding! 🏆', cls: 'perf--gold' };
    if (pct >= 70) return { msg: 'Well Done! 🎉', cls: 'perf--green' };
    if (pct >= 50) return { msg: 'Good Effort! 💪', cls: 'perf--blue' };
    return { msg: 'Keep Practising! 📚', cls: 'perf--orange' };
}

/* ═══════════════════════════════════════════════════════
   CategoryCard
═══════════════════════════════════════════════════════ */
function CategoryCard({ cat, onSelect }) {
    const Icon = cat.icon;
    return (
        <button
            className="ap-cat-card"
            style={{ '--cat-color': cat.color, '--cat-bg': cat.bg, '--cat-border': cat.border }}
            onClick={() => onSelect(cat)}
        >
            <div className="ap-cat-icon-wrap">
                <Icon className="ap-cat-icon" />
            </div>
            <h3 className="ap-cat-title">{cat.label}</h3>
            <p className="ap-cat-desc">{cat.desc}</p>
            <div className="ap-cat-footer">
                <span className="ap-cat-count">{cat.questions.length} questions</span>
                <span className="ap-cat-cta">Start Practice →</span>
            </div>
        </button>
    );
}

/* ═══════════════════════════════════════════════════════
   Quiz Phase
═══════════════════════════════════════════════════════ */
function QuizView({ cat, onFinish, onBack }) {
    const questions = cat.questions;
    const total = questions.length;

    const [idx, setIdx] = useState(0);
    const [selected, setSelected] = useState(Array(total).fill(null));
    const [submitted, setSubmitted] = useState(Array(total).fill(false));
    const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
    const timerRef = useRef(null);

    const q = questions[idx];
    const isSubmitted = submitted[idx];
    const userAns = selected[idx];

    /* ── Timer ── */
    const autoSubmit = useCallback(() => {
        setSubmitted(prev => {
            const n = [...prev]; n[idx] = true; return n;
        });
    }, [idx]);

    useEffect(() => {
        if (isSubmitted) { clearInterval(timerRef.current); return; }
        setTimeLeft(TIMER_SECONDS);
        timerRef.current = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) { clearInterval(timerRef.current); autoSubmit(); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [idx, isSubmitted, autoSubmit]);

    /* ── Actions ── */
    const handleSelect = (optIdx) => {
        if (isSubmitted) return;
        setSelected(prev => { const n = [...prev]; n[idx] = optIdx; return n; });
    };

    const handleSubmit = () => {
        clearInterval(timerRef.current);
        setSubmitted(prev => { const n = [...prev]; n[idx] = true; return n; });
    };

    const handleNext = () => {
        if (idx < total - 1) {
            setIdx(i => i + 1);
        } else {
            // All done → finish
            const answers = selected.map((s, i) => s === questions[i].ans);
            const correct = answers.filter(Boolean).length;
            onFinish({ correct, total });
        }
    };

    const handlePrev = () => { if (idx > 0) setIdx(i => i - 1); };

    /* ── Progress ── */
    const answered = submitted.filter(Boolean).length;
    const progress = Math.round((answered / total) * 100);

    /* ── Timer color ── */
    const timerCls = timeLeft <= 10 ? 'ap-timer--danger' : timeLeft <= 20 ? 'ap-timer--warn' : '';
    const timerPct = (timeLeft / TIMER_SECONDS) * 100;

    const optionCls = (i) => {
        if (!isSubmitted) return selected[idx] === i ? 'ap-opt--selected' : '';
        if (i === q.ans) return 'ap-opt--correct';
        if (i === userAns && userAns !== q.ans) return 'ap-opt--wrong';
        return 'ap-opt--dim';
    };

    return (
        <div className="ap-quiz-wrap">
            {/* ── Header bar ── */}
            <div className="ap-quiz-header">
                <button className="ap-back-btn" onClick={onBack}>
                    <RiArrowLeftLine /> Categories
                </button>
                <div className="ap-quiz-meta">
                    <span className="ap-cat-pill" style={{ background: cat.bg, color: cat.color, border: `1px solid ${cat.border}` }}>
                        {cat.label}
                    </span>
                    <span className="ap-q-progress">Q {idx + 1} / {total}</span>
                </div>
                {/* Timer */}
                <div className={`ap-timer ${timerCls}`}>
                    <RiTimeLine />
                    <span className="ap-timer-val">{timeLeft}s</span>
                    <div className="ap-timer-bar-wrap">
                        <div className="ap-timer-bar" style={{ width: `${timerPct}%` }} />
                    </div>
                </div>
            </div>

            {/* ── Overall progress bar ── */}
            <div className="ap-overall-progress">
                <div className="ap-overall-fill" style={{ width: `${progress}%` }} />
            </div>

            {/* ── Question card ── */}
            <div className="ap-q-card" key={idx}>
                <p className="ap-q-number">Question {idx + 1}</p>
                <p className="ap-q-text">{q.q}</p>

                <div className="ap-opts">
                    {q.opts.map((opt, i) => (
                        <button
                            key={i}
                            className={`ap-opt ${optionCls(i)}`}
                            onClick={() => handleSelect(i)}
                            disabled={isSubmitted}
                        >
                            <span className="ap-opt-letter">{String.fromCharCode(65 + i)}</span>
                            <span className="ap-opt-text">{opt}</span>
                            {isSubmitted && i === q.ans && <RiCheckboxCircleLine className="ap-opt-icon" />}
                            {isSubmitted && i === userAns && userAns !== q.ans && <RiCloseCircleLine className="ap-opt-icon" />}
                        </button>
                    ))}
                </div>

                {/* Explanation */}
                {isSubmitted && (
                    <div className={`ap-explanation ${userAns === q.ans ? 'ap-explanation--correct' : 'ap-explanation--wrong'}`}>
                        <strong>{userAns === q.ans ? '✅ Correct!' : `❌ Incorrect — Correct answer: ${q.opts[q.ans]}`}</strong>
                        <p>{q.exp}</p>
                    </div>
                )}
            </div>

            {/* ── Footer buttons ── */}
            <div className="ap-q-footer">
                <button
                    className="ap-nav-btn ap-nav-btn--prev"
                    onClick={handlePrev}
                    disabled={idx === 0}
                >
                    <RiArrowLeftLine /> Previous
                </button>

                <div className="ap-dot-row">
                    {questions.map((_, i) => (
                        <button
                            key={i}
                            className={`ap-dot ${i === idx ? 'ap-dot--current' : submitted[i] ? (selected[i] === questions[i].ans ? 'ap-dot--correct' : 'ap-dot--wrong') : ''}`}
                            onClick={() => setIdx(i)}
                        />
                    ))}
                </div>

                <div className="ap-right-btns">
                    {!isSubmitted && (
                        <button
                            className="ap-submit-btn"
                            onClick={handleSubmit}
                            disabled={userAns === null}
                        >
                            Submit
                        </button>
                    )}
                    <button
                        className="ap-nav-btn ap-nav-btn--next"
                        onClick={handleNext}
                        disabled={!isSubmitted}
                    >
                        {idx === total - 1 ? 'Finish' : 'Next'} <RiArrowRightLine />
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Results Phase
═══════════════════════════════════════════════════════ */
function ResultsView({ cat, result, onRestart, onBack }) {
    const { correct, total } = result;
    const wrong = total - correct;
    const pct = Math.round((correct / total) * 100);
    const { msg, cls } = perfMessage(pct);

    return (
        <div className="ap-results-wrap">
            <div className="ap-results-card">
                {/* Trophy */}
                <div className={`ap-trophy-wrap ${cls}`}>
                    <RiTrophyLine className="ap-trophy-icon" />
                </div>

                <h2 className="ap-results-title">{msg}</h2>
                <p className="ap-results-sub">You completed <strong>{cat.label}</strong></p>

                {/* Score ring */}
                <div className="ap-score-ring-wrap">
                    <svg className="ap-score-ring" viewBox="0 0 120 120">
                        <circle className="ap-score-track" cx="60" cy="60" r="50" />
                        <circle
                            className="ap-score-fill"
                            cx="60" cy="60" r="50"
                            style={{ '--pct': pct, '--color': cat.color }}
                            strokeDasharray={`${2 * Math.PI * 50}`}
                            strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                        />
                    </svg>
                    <div className="ap-score-center">
                        <span className="ap-score-pct" style={{ color: cat.color }}>{pct}%</span>
                        <span className="ap-score-label">Score</span>
                    </div>
                </div>

                {/* Stats row */}
                <div className="ap-result-stats">
                    <div className="ap-rstat ap-rstat--total">
                        <RiBarChartLine />
                        <span className="ap-rstat-val">{total}</span>
                        <span className="ap-rstat-lbl">Total</span>
                    </div>
                    <div className="ap-rstat ap-rstat--correct">
                        <RiCheckboxCircleLine />
                        <span className="ap-rstat-val">{correct}</span>
                        <span className="ap-rstat-lbl">Correct</span>
                    </div>
                    <div className="ap-rstat ap-rstat--wrong">
                        <RiCloseCircleLine />
                        <span className="ap-rstat-val">{wrong}</span>
                        <span className="ap-rstat-lbl">Wrong</span>
                    </div>
                </div>

                {/* Action buttons */}
                <div className="ap-result-btns">
                    <button className="ap-restart-btn" onClick={onRestart}>
                        <RiRestartLine /> Retry Test
                    </button>
                    <button className="ap-backtocats-btn" onClick={onBack}>
                        <RiArrowLeftLine /> All Categories
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════
   Main Page — 3-phase state machine
═══════════════════════════════════════════════════════ */
export default function StudentAptitude() {
    const [phase, setPhase] = useState('categories'); // 'categories' | 'quiz' | 'results'
    const [cat, setCat] = useState(null);
    const [result, setResult] = useState(null);

    const handleSelect = (c) => { setCat(c); setPhase('quiz'); };
    const handleFinish = (res) => { setResult(res); setPhase('results'); };
    const handleRestart = () => { setPhase('quiz'); };
    const handleBack = () => { setPhase('categories'); setCat(null); setResult(null); };

    return (
        <DashboardLayout>
            <div className="ap-page">

                {phase === 'categories' && (
                    <>
                        <div className="ap-page-header">
                            <h1 className="ap-page-title">Aptitude Practice</h1>
                            <p className="ap-page-sub">Choose a category and sharpen your placement skills</p>
                        </div>
                        <div className="ap-cat-grid">
                            {CATEGORIES.map(c => (
                                <CategoryCard key={c.id} cat={c} onSelect={handleSelect} />
                            ))}
                        </div>
                    </>
                )}

                {phase === 'quiz' && cat && (
                    <QuizView
                        cat={cat}
                        onFinish={handleFinish}
                        onBack={handleBack}
                    />
                )}

                {phase === 'results' && cat && result && (
                    <ResultsView
                        cat={cat}
                        result={result}
                        onRestart={handleRestart}
                        onBack={handleBack}
                    />
                )}

            </div>
        </DashboardLayout>
    );
}
