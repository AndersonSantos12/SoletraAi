const Icon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    "spell-check": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 16 6-12 6 12" />
        <path d="M8 12h8" />
        <path d="m16 20 2 2 4-4" />
      </svg>
    ),
    "gamepad-2": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="6" x2="10" y1="12" y2="12" />
        <line x1="8" x2="8" y1="10" y2="14" />
        <line x1="15" x2="15.01" y1="13" y2="13" />
        <line x1="18" x2="18.01" y1="11" y2="11" />
        <rect width="20" height="12" x="2" y="6" rx="6" />
      </svg>
    ),
    users: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    trophy: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
      </svg>
    ),
    "book-open": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    "plus-circle": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </svg>
    ),
    settings: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    "volume-2": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
    heart: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    clock: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    "check-circle": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    "x-circle": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="15" x2="9" y1="9" y2="15" />
        <line x1="9" x2="15" y1="9" y2="15" />
      </svg>
    ),
    "trash-2": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
    "user-plus": (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <line x1="20" x2="20" y1="8" y2="14" />
        <line x1="23" x2="17" y1="11" y2="11" />
      </svg>
    ),
    history: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l4 2" />
      </svg>
    ),
    download: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
      </svg>
    ),
    upload: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" x2="12" y1="3" y2="15" />
      </svg>
    ),
  };
  return icons[name] || null;
};

class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playCorrect() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.1);
    osc.frequency.setValueAtTime(783.99, now + 0.2);
    osc.frequency.setValueAtTime(1046.5, now + 0.3);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }

  playWrong() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.4);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  playClick() {
    if (!this.enabled) return;
    this.init();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }
}

const audioFX = new SoundFX();

const DEFAULT_WORDS = window.APP_DATA?.DEFAULT_WORDS || [];

const DEFAULT_STUDENTS = window.APP_DATA?.DEFAULT_STUDENTS || [];

const DIFFICULTY_LEVELS = window.APP_DATA?.DIFFICULTY_LEVELS || [
  "1",
  "2",
  "3",
  "Extra",
];

// const getDifficultyLabel = (level) => {
//   if (level === "Todos") return "Todos";
//   if (level === "Extra" || level === "Nível Extra") return "Nível Extra";
//   return `Nível ${level}`;
// };

const getDifficultyLabel = (level) => {
  switch (level) {
    case "Todos":
      return "Todos"; // Geral
    case "1":
      return "Nível 1"; // Fácil
    case "2":
      return "Nível 2"; // Médio
    case "3":
      return "Nível 3"; // Difícil
    case "Extra":
    case "Nível Extra":
      return "Extra"; // Avançado
    default:
      return level;
  }
};

const normalizeDifficulty = (value) =>
  ({
    Fácil: "1",
    Médio: "2",
    Difícil: "3",
    "Nível 1": "1",
    "Nível 2": "2",
    "Nível 3": "3",
    Extra: "Extra",
    "Nível Extra": "Extra",
  })[value] || value;

const normalizeWord = (word, index = 0) => ({
  ...word,
  difficulty: normalizeDifficulty(word.difficulty),
  number:
    word.number !== undefined && word.number !== null ? word.number : index + 1,
});

const AVATARS = window.APP_DATA?.AVATARS || [
  "🦊",
  "🐼",
  "🦁",
  "🦉",
  "🐯",
  "🐸",
  "🚀",
  "⭐",
  "🎨",
  "⚽",
];

const { useState, useEffect, useRef } = React;

function App() {
  const APP_DISABLED = false;

  if (APP_DISABLED) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-6 text-center">
        <div className="max-w-md space-y-4 bg-slate-800 p-8 rounded-2xl border border-red-500/30 shadow-2xl">
          <div className="text-5xl">🚫</div>
          <h1 className="text-2xl font-black text-red-400">
            Aplicativo Desativado
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Esta versão do <strong>SoletraAí</strong> foi encerrada e
            descontinuada.
          </p>
          <p className="text-xs text-slate-400">
            Por favor, desinstale o aplicativo do seu dispositivo ou remova o
            atalho da tela inicial.
          </p>
        </div>
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState("play");
  const [mode, setMode] = useState("classic");
  const [difficulty, setDifficulty] = useState("Todos");
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(30);

  const [wordsList, setWordsList] = useState(() => {
    const saved = localStorage.getItem("soletrando_custom_words");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((w, idx) => normalizeWord(w, idx));
        }
      } catch (e) {
        console.error(e);
      }
    }
    const defaultList = window.APP_DATA?.DEFAULT_WORDS || DEFAULT_WORDS;
    return defaultList.map((w, idx) => normalizeWord(w, idx));
  });

  const [usedWordsByGrade, setUsedWordsByGrade] = useState(() => {
    const saved = localStorage.getItem("soletrando_used_words_by_grade");
    if (saved) {
      try {
        return JSON.parse(saved) || {};
      } catch (e) {
        console.error(e);
      }
    }
    return {};
  });

  const [loadDefaultStudents, setLoadDefaultStudents] = useState(() => {
    const saved = localStorage.getItem("soletrando_load_default_students");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("soletrando_students");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    const defaultList = window.APP_DATA?.DEFAULT_STUDENTS || DEFAULT_STUDENTS;
    return defaultList;
  });

  const [activeStudentId, setActiveStudentId] = useState(() => {
    return localStorage.getItem("soletrando_active_student") || "";
  });

  const [newStudent, setNewStudent] = useState({
    name: "",
    avatar: "🦊",
  });

  const [selectedGradeFilter, setSelectedGradeFilter] = useState("Todas");

  const uniqueGrades = [
    "Todas",
    ...new Set(students.map((s) => s.grade).filter(Boolean)),
  ];

  const filteredStudents =
    selectedGradeFilter === "Todas"
      ? students
      : students.filter((s) => s.grade === selectedGradeFilter);
  const [selectedStudentForHistory, setSelectedStudentForHistory] =
    useState(null);
  const [modalMessage, setModalMessage] = useState(null);

  const [currentWordObj, setCurrentWordObj] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [timer, setTimer] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [gameStatus, setGameStatus] = useState("idle");

  const [showDefinition, setShowDefinition] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [showCategory, setShowCategory] = useState(false);
  const [showLengthHint, setShowLengthHint] = useState(false);
  const [expandDefinition, setExpandDefinition] = useState(false);
  const [expandExample, setExpandExample] = useState(false);
  const [showRevealedWord, setShowRevealedWord] = useState(false);

  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [speechRate, setSpeechRate] = useState(0.85);
  const [strictAccents, setStrictAccents] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [wordRemovalMode, setWordRemovalMode] = useState(() => {
    return (
      localStorage.getItem("soletrando_word_removal_mode") || "correct_only"
    );
  });

  const [editingStudentId, setEditingStudentId] = useState(null);
  const [editingScoreValue, setEditingScoreValue] = useState("");

  const [newWord, setNewWord] = useState({
    word: "",
    difficulty: "2",
    category: "Substantivo",
    definition: "",
    example: "",
  });
  const [wordListText, setWordListText] = useState("");
  const [wordListDifficulty, setWordListDifficulty] = useState("2");

  const inputRef = useRef(null);
  const importFileRef = useRef(null);
  const importBackupRef = useRef(null);

  useEffect(() => {
    const updateVoices = () => {
      if ("speechSynthesis" in window) {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
        const ptBrVoice =
          availableVoices.find(
            (v) => v.lang.includes("pt-BR") || v.lang.includes("pt_BR"),
          ) || availableVoices.find((v) => v.lang.startsWith("pt"));
        if (ptBrVoice && !selectedVoice) {
          setSelectedVoice(ptBrVoice);
        }
      }
    };

    updateVoices();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("soletrando_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(
      "soletrando_used_words_by_grade",
      JSON.stringify(usedWordsByGrade),
    );
  }, [usedWordsByGrade]);

  useEffect(() => {
    localStorage.setItem(
      "soletrando_load_default_students",
      JSON.stringify(loadDefaultStudents),
    );
  }, [loadDefaultStudents]);

  useEffect(() => {
    if (activeStudentId) {
      localStorage.setItem("soletrando_active_student", activeStudentId);
    }
  }, [activeStudentId]);

  useEffect(() => {
    localStorage.setItem("soletrando_custom_words", JSON.stringify(wordsList));
  }, [wordsList]);

  useEffect(() => {
    audioFX.enabled = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("soletrando_word_removal_mode", wordRemovalMode);
  }, [wordRemovalMode]);

  useEffect(() => {
    let interval = null;
    if (
      timerEnabled &&
      isTimerActive &&
      timer > 0 &&
      gameStatus === "playing"
    ) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timerEnabled && timer === 0 && gameStatus === "playing") {
      handleTimeOut();
    }
    return () => clearInterval(interval);
  }, [timerEnabled, isTimerActive, timer, gameStatus]);

  const speakWord = (text, rate = speechRate) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = rate;
    utterance.pitch = 1.0;

    window.speechSynthesis.speak(utterance);
  };

  const speakCurrentWord = (slow = false) => {
    if (!currentWordObj) return;
    audioFX.playClick();
    speakWord(currentWordObj.word, slow ? 0.5 : speechRate);
  };

  const speakSentence = () => {
    if (!currentWordObj) return;
    audioFX.playClick();
    speakWord(currentWordObj.example, speechRate);
  };

  const speakDefinition = () => {
    if (!currentWordObj) return;
    audioFX.playClick();
    speakWord(currentWordObj.definition, speechRate);
  };

  const getMaskedExample = (example, word) => {
    if (!example || !word) return example;
    const escapedWord = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return example.replace(
      new RegExp(escapedWord, "gi"),
      "_".repeat(word.length),
    );
  };

  const currentStudentObj =
    students.find((s) => s.id === activeStudentId) || students[0];

  const markWordAsUsed = (word) => {
    const currentGrade =
      currentStudentObj?.grade ||
      (selectedGradeFilter !== "Todas" ? selectedGradeFilter : null);
    if (!currentGrade) return;

    setUsedWordsByGrade((prev) => {
      const gradeList = prev[currentGrade] || [];
      if (gradeList.includes(word)) return prev;
      return {
        ...prev,
        [currentGrade]: [...gradeList, word],
      };
    });
  };

  const handleClearUsedWordsForGrade = (grade) => {
    setUsedWordsByGrade((prev) => {
      const updated = { ...prev };
      delete updated[grade];
      return updated;
    });
    audioFX.playCorrect();
    setModalMessage({
      title: "Palavras Liberadas!",
      body: `O histórico de palavras usadas na turma "${grade}" foi resetado com sucesso.`,
    });
  };

  const handleClearAllUsedWords = () => {
    setUsedWordsByGrade({});
    audioFX.playCorrect();
    setModalMessage({
      title: "Tudo Liberado!",
      body: "O histórico de palavras usadas em todas as turmas foi resetado.",
    });
  };

  const handleExportBackup = () => {
    const backupData = {
      students,
      usedWordsByGrade,
      wordsList,
      loadDefaultStudents,
      wordRemovalMode,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toLocaleDateString("pt-BR").replace(/\//g, "-");
    a.href = url;
    a.download = `backup_soletra_ai_${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    audioFX.playCorrect();
  };

  const handleImportBackup = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());

      if (Array.isArray(data.students)) setStudents(data.students);
      if (data.usedWordsByGrade) setUsedWordsByGrade(data.usedWordsByGrade);
      if (Array.isArray(data.wordsList)) setWordsList(data.wordsList);
      if (typeof data.loadDefaultStudents === "boolean")
        setLoadDefaultStudents(data.loadDefaultStudents);
      if (data.wordRemovalMode) setWordRemovalMode(data.wordRemovalMode);

      setModalMessage({
        title: "Backup Restaurado!",
        body: "Todos os alunos, pontuações, palavras usadas e listas foram restaurados com sucesso!",
      });
      audioFX.playCorrect();
    } catch (err) {
      setModalMessage({
        title: "Falha na Restauração",
        body: "O arquivo selecionado não é um backup JSON válido do SoletraAí.",
      });
    }
  };

  const startNewRound = () => {
    const currentGrade = currentStudentObj?.grade || selectedGradeFilter;
    const usedInGrade =
      currentGrade && currentGrade !== "Todas"
        ? usedWordsByGrade[currentGrade] || []
        : [];

    let filtered = wordsList;
    if (difficulty !== "Todos") {
      filtered = wordsList.filter((w) => w.difficulty === difficulty);
    }

    if (
      wordRemovalMode !== "never" &&
      currentGrade &&
      currentGrade !== "Todas"
    ) {
      filtered = filtered.filter((w) => !usedInGrade.includes(w.word));
    }

    if (filtered.length === 0) {
      const levelName =
        difficulty === "Todos" ? "Geral" : getDifficultyLabel(difficulty);
      setModalMessage({
        title: "Palavras Esgotadas!",
        body: `Todas as palavras do ${levelName} já foram utilizadas para a turma "${currentGrade}". Você pode resetar o histórico em Opções.`,
      });
      setGameStatus("idle");
      return;
    }

    const randomIndex = Math.floor(Math.random() * filtered.length);
    const chosen = filtered[randomIndex];

    setCurrentWordObj(chosen);
    setUserInput("");
    setShowDefinition(false);
    setShowExample(false);
    setShowCategory(false);
    setShowLengthHint(false);
    setExpandDefinition(false);
    setExpandExample(false);
    setShowRevealedWord(false);
    setGameStatus("playing");

    if (timerEnabled) {
      const initialTime = mode === "timed" ? 15 : timerSeconds;
      setTimer(initialTime);
      setIsTimerActive(true);
    } else {
      setIsTimerActive(false);
    }

    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const startGame = () => {
    if (students.length === 0) {
      setModalMessage({
        title: "Cadastre um Aluno Primeiro",
        body: "Você precisa cadastrar ao menos um aluno na aba 'Alunos & Placar' antes de jogar!",
      });
      return;
    }
    if (!activeStudentId) {
      setModalMessage({
        title: "Selecione um Aluno",
        body: "Escolha um aluno no menu superior antes de iniciar a rodada!",
      });
      return;
    }
    setScore(0);
    setStreak(0);
    setLives(3);
    audioFX.playClick();
    startNewRound();
  };

  const handleSelectStudent = (id) => {
    setActiveStudentId(id);
    setScore(0);
    setStreak(0);
    setLives(3);
    setGameStatus("idle");
    setCurrentWordObj(null);
    setUserInput("");
    setIsTimerActive(false);
  };

  const normalizeStr = (str) => {
    return str
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  const updateStudentScore = (earnedPoints, isCorrect, wordAttempted) => {
    if (!activeStudentId) return;

    setStudents((prevStudents) => {
      return prevStudents.map((student) => {
        if (student.id !== activeStudentId) return student;

        const newTotalScore = Math.max(0, student.totalScore + earnedPoints);
        const newCorrect = isCorrect
          ? student.correctWords + 1
          : student.correctWords;
        const newTotalWords = student.totalWords + 1;
        const newStreak = isCorrect
          ? Math.max(student.highestStreak, streak + 1)
          : student.highestStreak;

        const newLog = {
          date: new Date().toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          word: wordAttempted,
          isCorrect,
          points: earnedPoints,
        };

        return {
          ...student,
          totalScore: newTotalScore,
          correctWords: newCorrect,
          totalWords: newTotalWords,
          highestStreak: newStreak,
          history: [newLog, ...(student.history || []).slice(0, 19)],
        };
      });
    });
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (gameStatus !== "playing" || !userInput.trim() || !currentWordObj)
      return;

    const target = currentWordObj.word.trim();
    const userVal = userInput.trim();

    let isCorrect = false;
    if (strictAccents) {
      isCorrect = userVal.toLowerCase() === target.toLowerCase();
    } else {
      isCorrect = normalizeStr(userVal) === normalizeStr(target);
    }

    if (isCorrect) {
      audioFX.playCorrect();
      setGameStatus("correct");
      const wordScore = 10;
      const newScore = score + wordScore;
      const newStreak = streak + 1;

      setScore(newScore);
      setStreak(newStreak);

      updateStudentScore(wordScore, true, target);

      if (
        wordRemovalMode === "correct_only" ||
        wordRemovalMode === "all_used"
      ) {
        markWordAsUsed(target);
      }

      if (newStreak % 3 === 0 && typeof confetti === "function") {
        confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
      }
    } else {
      audioFX.playWrong();
      setGameStatus("wrong");
      setStreak(0);

      const newLives = lives - 1;
      setLives(newLives);

      updateStudentScore(0, false, target);

      if (wordRemovalMode === "all_used") {
        markWordAsUsed(target);
      }

      if (mode === "classic" && newLives <= 0) {
        setGameStatus("gameover");
      }
    }
  };

  const handleTimeOut = () => {
    if (!currentWordObj) return;
    const target = currentWordObj.word;
    audioFX.playWrong();
    setGameStatus("timeout");
    setStreak(0);
    const newLives = lives - 1;
    setLives(newLives);

    updateStudentScore(0, false, target);

    if (wordRemovalMode === "all_used") {
      markWordAsUsed(target);
    }

    if (mode === "classic" && newLives <= 0) {
      setGameStatus("gameover");
    }
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const names = newStudent.name
      .split(/\r?\n/)
      .map((name) => name.trim())
      .filter(Boolean);
    if (names.length === 0) return;

    const createdStudents = names.map((name, index) => ({
      id: `${Date.now()}-${index}`,
      name,
      grade: newStudent.grade || "5º Ano",
      avatar: newStudent.avatar || "🦊",
      totalScore: 0,
      gamesPlayed: 0,
      correctWords: 0,
      totalWords: 0,
      highestStreak: 0,
      history: [],
    }));

    setStudents((prev) => [...prev, ...createdStudents]);
    setActiveStudentId(createdStudents[createdStudents.length - 1].id);
    setNewStudent({ name: "", grade: "", avatar: "🦊" });
    audioFX.playCorrect();
  };

  const handleDeleteStudent = (studentId) => {
    const filtered = students.filter((s) => s.id !== studentId);
    setStudents(filtered);
    if (activeStudentId === studentId) {
      setActiveStudentId(filtered[0] ? filtered[0].id : "");
    }
    audioFX.playClick();
  };

  const handleAddCustomWord = (e) => {
    e.preventDefault();
    if (!newWord.word || !newWord.definition) return;

    const maxNum = wordsList.reduce(
      (max, w) => Math.max(max, w.number || 0),
      0,
    );

    const added = {
      ...newWord,
      word: newWord.word.trim(),
      example: newWord.example || `Exemplo com a palavra ${newWord.word}.`,
      number: maxNum + 1,
    };

    setWordsList([added, ...wordsList]);
    setNewWord({
      word: "",
      difficulty: "2",
      category: "Substantivo",
      definition: "",
      example: "",
    });
    audioFX.playCorrect();
  };

  const handleAddWordList = (e) => {
    e.preventDefault();
    const words = wordListText
      .split(/[\n,;]+/)
      .map((word) => word.trim())
      .filter(Boolean);

    if (words.length === 0) return;

    let currentMax = wordsList.reduce(
      (max, w) => Math.max(max, w.number || 0),
      0,
    );

    const addedWords = words.map((word) => ({
      word,
      difficulty: wordListDifficulty,
      category: "Substantivo",
      definition: "Definição a consultar.",
      example: `Exemplo com a palavra ${word}.`,
      number: ++currentMax,
    }));

    setWordsList((currentWords) => [...addedWords, ...currentWords]);
    setWordListText("");
    audioFX.playCorrect();
  };

  const handleImportWordsJson = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    try {
      const importedData = JSON.parse(await file.text());
      const importedGroups = Array.isArray(importedData?.niveis)
        ? importedData.niveis
        : [];
      const importedWords = importedGroups.flatMap((group) =>
        (Array.isArray(group.palavras) ? group.palavras : []).map((item) => ({
          ...item,
          nivel: item.nivel || group.nivel,
        })),
      );

      if (importedWords.length === 0) {
        throw new Error("O arquivo não contém palavras organizadas por nível.");
      }

      const missingField = importedWords.find(
        (item) =>
          !item.palavra ||
          !item.nivel ||
          !item.categoria ||
          !item.definicao ||
          !item.exemplo,
      );
      if (missingField) {
        throw new Error(
          "Cada palavra precisa ter palavra, nível, categoria, definição e exemplo.",
        );
      }

      let currentMax = wordsList.reduce(
        (max, w) => Math.max(max, w.number || 0),
        0,
      );

      const wordsToAdd = importedWords.map((item) => ({
        word: String(item.palavra).trim(),
        difficulty: normalizeDifficulty(String(item.nivel).trim()),
        category: String(item.categoria).trim(),
        definition: String(item.definicao).trim(),
        example: String(item.exemplo).trim(),
        number: item.numero || item.number || ++currentMax,
      }));

      const invalidLevel = wordsToAdd.find(
        (item) => !DIFFICULTY_LEVELS.includes(item.difficulty),
      );
      if (invalidLevel) {
        throw new Error(
          "Os níveis permitidos são Nível 1, Nível 2, Nível 3 e Nível Extra.",
        );
      }

      setWordsList((currentWords) => [...wordsToAdd, ...currentWords]);
      setModalMessage({
        title: "Lista importada",
        body: `${wordsToAdd.length} palavra(s) foram adicionadas à lista.`,
      });
      audioFX.playCorrect();
    } catch (error) {
      setModalMessage({
        title: "Não foi possível importar",
        body: error.message || "Verifique se o arquivo JSON está válido.",
      });
    }
  };

  const handleDeleteWord = (indexToDelete) => {
    const updated = wordsList.filter((_, idx) => idx !== indexToDelete);
    setWordsList(updated);
    audioFX.playClick();
  };

  const getNumberedWords = (sourceList = wordsList) => {
    return sourceList;
  };

  const groupWordsByDifficulty = (sourceList = wordsList) => {
    return DIFFICULTY_LEVELS.map((level) => ({
      level,
      items: sourceList.filter((item) => item.difficulty === level),
    })).filter((group) => group.items.length > 0);
  };

  const getCurrentWordNumber = () => {
    return currentWordObj?.number ?? null;
  };

  const getPrintableWords = (targetDifficulty = difficulty) => {
    const source =
      targetDifficulty === "Todos"
        ? wordsList
        : wordsList.filter((item) => item.difficulty === targetDifficulty);
    return getNumberedWords(source);
  };

  const handlePrintGabarito = (targetDifficulty = difficulty) => {
    const printableGroups =
      targetDifficulty === "Todos"
        ? groupWordsByDifficulty()
        : [
            {
              level: targetDifficulty,
              items: getPrintableWords(targetDifficulty),
            },
          ];

    const title =
      targetDifficulty === "Todos"
        ? "Gabarito Geral"
        : `Gabarito - ${getDifficultyLabel(targetDifficulty)}`;

    const content = printableGroups
      .map(
        (group) => `
          <div class="level-section">
              <h2>${getDifficultyLabel(group.level)}</h2>
              <div class="grid">
                  ${
                    group.items
                      .map(
                        (item) =>
                          `<div class="row"><span class="num">${String(item.number).padStart(2, "0")}</span><span class="word">${item.word}</span></div>`,
                      )
                      .join("") ||
                    "<p>Nenhuma palavra cadastrada para este nível.</p>"
                  }
              </div>
          </div>
        `,
      )
      .join("");

    const printFrame = document.createElement("iframe");
    printFrame.setAttribute("title", title);
    printFrame.style.position = "fixed";
    printFrame.style.right = "0";
    printFrame.style.bottom = "0";
    printFrame.style.width = "0";
    printFrame.style.height = "0";
    printFrame.style.border = "0";
    document.body.appendChild(printFrame);

    const printDocument =
      printFrame.contentDocument || printFrame.contentWindow.document;
    printFrame.onload = () => {
      printFrame.contentWindow.focus();
      printFrame.contentWindow.print();
      setTimeout(() => printFrame.remove(), 1000);
    };

    printDocument.open();
    printDocument.write(`
      <html>
          <head>
              <title>${title}</title>
              <style>
                  body {
                      font-family: Arial, sans-serif;
                      background: #f8fafc;
                      color: #0f172a;
                      padding: 28px;
                      margin: 0;
                  }
                  @page {
                      margin: 12mm;
                  }
                  h1 {
                      text-align: center;
                      margin-bottom: 20px;
                      color: #0b4e48;
                      font-size: 28px;
                  }
                  .level-section {
                      margin-bottom: 24px;
                      break-inside: avoid;
                      page-break-inside: avoid;
                  }
                  .level-section h2 {
                      margin: 0 0 12px;
                      font-size: 22px;
                      color: #5a2d70;
                      break-after: avoid;
                      page-break-after: avoid;
                  }
                  .grid {
                      display: grid;
                      grid-template-columns: repeat(2, minmax(180px, 1fr));
                      gap: 12px 18px;
                  }
                  .row {
                      display: flex;
                      align-items: center;
                      gap: 12px;
                      border: 1px solid #dbeafe;
                      background: white;
                      border-radius: 10px;
                      padding: 10px 12px;
                      min-height: 52px;
                      break-inside: avoid;
                      page-break-inside: avoid;
                  }
                  .num {
                      min-width: 38px;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      background: #0b4e48;
                      color: white;
                      font-weight: bold;
                      border-radius: 8px;
                      padding: 6px 8px;
                      font-size: 14px;
                  }
                  .word {
                      min-width: 0;
                      font-size: 18px;
                      font-weight: 700;
                      letter-spacing: 0.04em;
                      text-transform: lowercase;
                      overflow-wrap: anywhere;
                      word-break: break-word;
                  }
                  @media print {
                      body { padding: 14px; }
                  }
              </style>
          </head>
          <body>
              <h1>${title}</h1>
              ${content || "<p>Nenhuma palavra cadastrada para este filtro.</p>"}
          </body>
      </html>
    `);
    printDocument.close();
  };

  return (
    <div className="app-container max-w-5xl mx-auto overflow-hidden">
      <header className="header-bg p-5 text-white flex flex-col md:flex-row justify-between items-center gap-4 border-b border-teal-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-[#0b4e48] border border-white/20 flex items-center justify-center shadow-lg">
            <svg
              viewBox="0 0 100 100"
              className="w-8 h-8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 25C20 19.4772 24.4772 15 30 15H70C75.5228 15 80 19.4772 80 25V60C80 65.5228 75.5228 70 70 70H38L24 82V70H30C24.4772 70 20 65.5228 20 60V25Z"
                fill="#ffffff"
                fillOpacity="0.15"
                stroke="#c7f9f5"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M58 33C55 30 44 29 42 35C40 41 60 41 58 50C56 56 46 57 41 53"
                stroke="#fbbf24"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M68 38C70 41 70 45 68 48"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M74 34C78 39 78 47 74 52"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold font-brand tracking-wide text-white flex items-center">
              <span className="text-[#c7f9f5]">Soletra</span>
              <span className="text-amber-300">Aí</span>
              <span className="text-[#c7f9f5] ml-1.5"> - Amélia</span>
            </h1>
            <p className="text-xs font-medium text-[#c7f9f5]">
              Prof.° Anderson S. - 2026
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center justify-center bg-black/20 p-1.5 rounded-xl border border-white/10 gap-1">
          <button
            onClick={() => {
              setActiveTab("play");
              audioFX.playClick();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs md:text-sm transition ${activeTab === "play" ? "bg-white text-[#0b4e48] shadow-md font-bold" : "text-[#c7f9f5] hover:text-white hover:bg-white/10"}`}
          >
            <Icon name="gamepad-2" className="w-4 h-4" /> Jogar
          </button>
          <button
            onClick={() => {
              setActiveTab("students");
              audioFX.playClick();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs md:text-sm transition ${activeTab === "students" ? "bg-white text-[#0b4e48] shadow-md font-bold" : "text-[#c7f9f5] hover:text-white hover:bg-white/10"}`}
          >
            <Icon name="users" className="w-4 h-4" /> Alunos & Placar
          </button>
          <button
            onClick={() => {
              setActiveTab("study");
              audioFX.playClick();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs md:text-sm transition ${activeTab === "study" ? "bg-white text-[#0b4e48] shadow-md font-bold" : "text-[#c7f9f5] hover:text-white hover:bg-white/10"}`}
          >
            <Icon name="book-open" className="w-4 h-4" /> Dicionário
          </button>
          <button
            onClick={() => {
              setActiveTab("custom");
              audioFX.playClick();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs md:text-sm transition ${activeTab === "custom" ? "bg-white text-[#0b4e48] shadow-md font-bold" : "text-[#c7f9f5] hover:text-white hover:bg-white/10"}`}
          >
            <Icon name="plus-circle" className="w-4 h-4" /> Palavras
          </button>
          <button
            onClick={() => {
              setActiveTab("settings");
              audioFX.playClick();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs md:text-sm transition ${activeTab === "settings" ? "bg-white text-[#0b4e48] shadow-md font-bold" : "text-[#c7f9f5] hover:text-white hover:bg-white/10"}`}
          >
            <Icon name="settings" className="w-4 h-4" /> Opções
          </button>
        </nav>
      </header>

      <main className="p-4 md:p-6 space-y-6">
        {activeTab === "play" && (
          <div className="space-y-6">
            <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 border border-teal-200">
              <div className="flex flex-wrap items-center gap-2 bg-[#f0f8f7] px-3.5 py-2 rounded-lg border border-teal-200">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-slate-600 uppercase">
                    Turma:
                  </span>
                  <select
                    value={selectedGradeFilter}
                    onChange={(e) => setSelectedGradeFilter(e.target.value)}
                    className="bg-transparent text-[#5a2d70] font-extrabold text-xs focus:outline-none cursor-pointer mr-2"
                  >
                    {uniqueGrades.map((grade) => (
                      <option
                        key={grade}
                        value={grade}
                        className="text-slate-800"
                      >
                        {grade === "Todas" ? "Todas as Turmas" : grade}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="h-4 w-px bg-teal-300 hidden sm:block"></div>

                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-slate-600 uppercase">
                    Aluno:
                  </span>
                  {filteredStudents.length > 0 ? (
                    <select
                      value={activeStudentId}
                      onChange={(e) => handleSelectStudent(e.target.value)}
                      className="bg-transparent text-[#0b4e48] font-extrabold text-sm focus:outline-none cursor-pointer"
                    >
                      <option value="" className="text-slate-400 font-semibold">
                        -- Selecionar Aluno --
                      </option>
                      {filteredStudents.map((s) => (
                        <option
                          key={s.id}
                          value={s.id}
                          className="text-slate-800"
                        >
                          {s.avatar} {s.name} ({s.grade}) - {s.totalScore} pts
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-xs text-red-600 font-bold">
                      Nenhum aluno nesta turma
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-600 uppercase mr-1">
                  Modo:
                </span>
                <button
                  onClick={() => {
                    setMode("classic");
                    audioFX.playClick();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${mode === "classic" ? "bg-[#0b4e48] text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                >
                  💖 3 Vidas
                </button>
                <button
                  onClick={() => {
                    setMode("practice");
                    audioFX.playClick();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${mode === "practice" ? "bg-[#0b4e48] text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                >
                  🎓 Treino Livre
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-600 uppercase">
                  Cronômetro:
                </span>
                <button
                  onClick={() => {
                    const nextState = !timerEnabled;
                    setTimerEnabled(nextState);
                    audioFX.playClick();
                    if (nextState) {
                      if (gameStatus === "playing") {
                        const initialTime =
                          mode === "timed" ? 15 : timerSeconds;
                        setTimer(initialTime);
                        setIsTimerActive(true);
                      }
                    } else {
                      setIsTimerActive(false);
                    }
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-xs transition border ${timerEnabled ? "bg-teal-100 text-[#0b4e48] border-teal-300" : "bg-slate-100 text-slate-500 border-slate-300"}`}
                >
                  <Icon name="clock" className="w-3.5 h-3.5" />
                  {timerEnabled
                    ? "LIGADO (" + timerSeconds + "s)"
                    : "DESLIGADO"}
                </button>
              </div>

              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-slate-600 uppercase mr-1">
                  Nível:
                </span>
                {["Todos", ...DIFFICULTY_LEVELS].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setDifficulty(lvl);
                      audioFX.playClick();
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${difficulty === lvl ? "bg-[#5a2d70] text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
                  >
                    {getDifficultyLabel(lvl)}
                  </button>
                ))}
              </div>
            </div>

            {gameStatus === "idle" ? (
              <div className="glass-panel p-8 rounded-2xl text-center flex flex-col items-center justify-center min-h-[380px] border border-teal-200">
                {currentStudentObj && (
                  <div className="mb-4 bg-[#f0f8f7] px-4 py-2 rounded-xl border border-teal-200 flex items-center gap-2">
                    <span className="text-2xl">{currentStudentObj.avatar}</span>
                    <div className="text-left">
                      <div className="text-xs text-slate-500 font-bold uppercase">
                        Jogando como:
                      </div>
                      <div className="text-sm font-extrabold text-[#0b4e48]">
                        {currentStudentObj.name} ({currentStudentObj.grade})
                      </div>
                    </div>
                  </div>
                )}

                <div className="w-20 h-20 bg-teal-100 border-2 border-teal-500/30 rounded-full flex items-center justify-center mb-4 animate-bounce">
                  <Icon name="volume-2" className="w-10 h-10 text-[#0b4e48]" />
                </div>
                <h2 className="text-3xl font-extrabold font-brand mb-2 text-[#0b4e48]">
                  Pronto para Soletrar?
                </h2>
                <p className="text-slate-600 max-w-md mb-6 text-sm">
                  Aperte o botão abaixo para ouvir a palavra. Solicite dicas de
                  definição, exemplo em frase e categoria se precisar!
                </p>
                <button
                  onClick={startGame}
                  className="px-8 py-4 bg-[#0b4e48] hover:bg-[#136c64] text-white font-extrabold text-lg rounded-xl shadow-lg hover:scale-105 transition duration-200 active:scale-95 flex items-center gap-2"
                >
                  ▶ Começar a Soletrar
                </button>
              </div>
            ) : (
              <div className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden border border-teal-200">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="text-xs text-slate-500 uppercase font-bold">
                        Aluno
                      </div>
                      <div className="text-sm font-extrabold text-[#0b4e48] flex items-center gap-1.5">
                        <span>{currentStudentObj?.avatar}</span>
                        <span>{currentStudentObj?.name}</span>
                      </div>
                    </div>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase font-bold">
                        Pontos da Rodada
                      </div>
                      <div className="text-2xl font-extrabold text-amber-600">
                        {score}
                      </div>
                    </div>
                    <div className="h-8 w-px bg-slate-200"></div>
                    <div>
                      <div className="text-xs text-slate-500 uppercase font-bold">
                        Combo
                      </div>
                      <div className="text-2xl font-extrabold text-[#5a2d70]">
                        🔥 {streak}
                      </div>
                    </div>
                  </div>

                  {mode === "classic" && (
                    <div className="flex items-center gap-1.5 bg-[#f0f8f7] px-3 py-1.5 rounded-xl border border-teal-200">
                      {[1, 2, 3].map((heartIndex) => (
                        <Icon
                          key={heartIndex}
                          name="heart"
                          className={`w-6 h-6 transition-colors ${heartIndex <= lives ? "text-red-500 fill-red-500" : "text-slate-300"}`}
                        />
                      ))}
                    </div>
                  )}

                  {timerEnabled ? (
                    <div
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono font-bold text-lg border ${timer <= 5 ? "bg-red-50 border-red-300 text-red-600 animate-pulse" : "bg-[#f0f8f7] border-teal-200 text-[#0b4e48]"}`}
                    >
                      <Icon name="clock" className="w-5 h-5" />
                      <span>{timer}s</span>
                    </div>
                  ) : (
                    <div className="px-3 py-1.5 rounded-xl font-bold text-xs bg-slate-100 border border-slate-300 text-slate-600">
                      ⏱️ Tempo Livre
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center justify-center my-4">
                  <button
                    onClick={() => speakCurrentWord(false)}
                    className="w-24 h-24 rounded-full bg-[#0b4e48] hover:bg-[#136c64] text-white flex flex-col items-center justify-center shadow-xl pulse-audio transition duration-200 active:scale-95 group mb-3"
                    title="Ouvir Palavra Novamente"
                  >
                    <span className="text-xs font-bold tracking-wider uppercase">
                      Palavra
                    </span>
                    <span className="text-3xl font-black leading-none">
                      {getCurrentWordNumber() ?? "--"}
                    </span>
                  </button>

                  <div className="flex items-center gap-2 mt-2 flex-wrap justify-center">
                    <button
                      onClick={() => speakCurrentWord(true)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs text-slate-700 font-semibold flex items-center gap-1.5 transition"
                    >
                      Ouvir Devagar
                    </button>
                    <span className="text-xs text-slate-400">|</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-teal-50 text-[#0b4e48] border border-teal-200">
                      {getDifficultyLabel(currentWordObj?.difficulty)}
                    </span>
                    <button
                      onClick={() => speakCurrentWord(false)}
                      className="text-xs font-black px-2.5 py-1 rounded-md bg-[#0b4e48] text-white border border-[#0b4e48] hover:bg-[#136c64] transition flex items-center gap-1.5"
                      title="Ouvir palavra"
                    >
                      <Icon name="volume-2" className="w-3.5 h-3.5" />
                      Ouvir
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 my-6 max-w-3xl mx-auto">
                  <button
                    onClick={() => {
                      setShowDefinition(true);
                    }}
                    onDoubleClick={() =>
                      setExpandDefinition((expanded) => !expanded)
                    }
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${showDefinition ? "bg-teal-50 border-teal-300 text-[#0b4e48]" : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"}`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      💡 Definição
                    </span>
                    <span
                      className={`text-xs mt-1 font-medium ${expandDefinition ? "" : "line-clamp-2"}`}
                    >
                      {showDefinition
                        ? currentWordObj?.definition
                        : "Clique para revelar"}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setShowExample(true);
                    }}
                    onDoubleClick={() =>
                      setExpandExample((expanded) => !expanded)
                    }
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${showExample ? "bg-teal-50 border-teal-300 text-[#0b4e48]" : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"}`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      📝 Exemplo
                    </span>
                    <span className="text-xs mt-1 font-medium whitespace-normal">
                      {showExample
                        ? getMaskedExample(
                            currentWordObj?.example,
                            currentWordObj?.word,
                          )
                        : "Clique para revelar frase"}
                    </span>
                  </button>
                  <button
                    onClick={() => setShowCategory(true)}
                    className={`p-3 rounded-xl border text-left transition flex flex-col justify-between ${showCategory ? "bg-teal-50 border-teal-300 text-[#0b4e48]" : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"}`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      🏷️ Categoria
                    </span>
                    <span className="text-xs mt-1 font-medium">
                      {showCategory
                        ? currentWordObj?.category
                        : "Clique para ver classe"}
                    </span>
                  </button>
                </div>

                {gameStatus === "playing" && (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="relative max-w-lg mx-auto">
                      <input
                        ref={inputRef}
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Digite a palavra aqui..."
                        autoFocus
                        autoComplete="off"
                        spellCheck="false"
                        className="w-full px-6 py-4 bg-white border-2 border-teal-300 focus:border-[#5a2d70] rounded-xl text-center text-2xl font-bold tracking-widest text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-[#5a2d70]/10 transition shadow-sm font-mono"
                      />
                    </div>

                    <div className="flex justify-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-8 py-3.5 bg-[#0b4e48] hover:bg-[#136c64] text-white font-extrabold rounded-xl shadow-md hover:scale-105 active:scale-95 transition text-sm"
                      >
                        Confirmar Soletração
                      </button>
                    </div>
                  </form>
                )}

                {gameStatus === "correct" && (
                  <div className="mt-6 p-6 rounded-2xl bg-emerald-50 border border-emerald-300 text-center animate-fade-in">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full mb-2">
                      <Icon name="check-circle" className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-800">
                      Resposta Correta!
                    </h3>
                    <p className="text-xs text-emerald-700 mt-3 font-medium">
                      +10 pontos adicionados ao perfil de{" "}
                      {currentStudentObj?.name}.
                    </p>

                    <button
                      onClick={startNewRound}
                      className="mt-4 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow transition"
                    >
                      Próxima Palavra ➔
                    </button>
                  </div>
                )}

                {(gameStatus === "wrong" || gameStatus === "timeout") && (
                  <div className="mt-6 p-6 rounded-2xl bg-red-50 border border-red-300 text-center animate-fade-in">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-red-100 text-red-600 rounded-full mb-2">
                      <Icon
                        name={gameStatus === "timeout" ? "clock" : "x-circle"}
                        className="w-8 h-8"
                      />
                    </div>
                    <h3 className="text-2xl font-bold text-red-800">
                      {gameStatus === "timeout"
                        ? "Tempo Esgotado!"
                        : "Ops! Incorreto"}
                    </h3>

                    <div className="my-4">
                      <span
                        onDoubleClick={() => setShowRevealedWord(true)}
                        className={`inline-block font-mono text-xl font-black tracking-wider px-4 py-1.5 rounded-lg border select-none cursor-pointer transition-all duration-300 ${
                          showRevealedWord
                            ? "filter-none bg-white text-emerald-700 border-emerald-300 shadow-sm"
                            : "filter blur-sm bg-slate-200/80 text-slate-700 border-slate-300 hover:bg-slate-200"
                        }`}
                        title="Dê dois cliques para visualizar a resposta"
                      >
                        {currentWordObj?.word}
                      </span>
                    </div>

                    <div className="mt-2 text-xs text-slate-600">
                      {gameStatus === "timeout"
                        ? "O tempo limite de resposta terminou antes da confirmação."
                        : "Você pode ouvir a palavra novamente antes de tentar outra palavra."}
                    </div>

                    <button
                      onClick={startNewRound}
                      className="mt-5 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-extrabold rounded-xl transition"
                    >
                      Tentar Próxima ➔
                    </button>
                  </div>
                )}

                {gameStatus === "gameover" && (
                  <div className="mt-6 p-8 rounded-2xl bg-red-50/50 border-2 border-red-200 text-center animate-fade-in">
                    <div className="text-4xl mb-2">💔</div>
                    <h3 className="text-3xl font-extrabold font-brand text-red-700">
                      Fim de Jogo!
                    </h3>
                    <p className="text-slate-600 mt-2 text-sm">
                      Suas 3 vidas acabaram no Modo Show.
                    </p>

                    <div className="flex justify-center gap-6 my-6">
                      <div className="bg-white p-3 rounded-xl border border-slate-200 min-w-[120px]">
                        <div className="text-xs text-slate-500">
                          Pontos da Partida
                        </div>
                        <div className="text-2xl font-bold text-amber-600">
                          {score}
                        </div>
                      </div>
                      <div className="bg-white p-3 rounded-xl border border-slate-200 min-w-[120px]">
                        <div className="text-xs text-slate-500">
                          Pontuação Total
                        </div>
                        <div className="text-2xl font-bold text-[#0b4e48]">
                          {currentStudentObj?.totalScore}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={startGame}
                      className="px-8 py-3.5 bg-[#0b4e48] hover:bg-[#136c64] text-white font-extrabold rounded-xl shadow-lg transition"
                    >
                      Reiniciar Jogo
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === "students" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="glass-panel p-6 rounded-2xl space-y-4 border border-teal-200">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="user-plus" className="w-5 h-5 text-[#0b4e48]" />
                  <h2 className="text-xl font-extrabold font-brand text-[#0b4e48]">
                    Cadastrar Aluno
                  </h2>
                </div>

                <form onSubmit={handleAddStudent} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nome completo (um aluno por linha)
                    </label>
                    <textarea
                      required
                      value={newStudent.name}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, name: e.target.value })
                      }
                      placeholder={"Ex: João Souza\nMaria Oliveira"}
                      rows={4}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48] resize-y"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Turma / Série
                    </label>
                    <input
                      type="text"
                      required
                      value={newStudent.grade}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, grade: e.target.value })
                      }
                      placeholder="Ex: 5º Ano A"
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Escolha um Avatar
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {AVATARS.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() =>
                            setNewStudent({ ...newStudent, avatar: emoji })
                          }
                          className={`w-10 h-10 rounded-xl text-xl flex items-center justify-center transition ${newStudent.avatar === emoji ? "bg-[#0b4e48] scale-110 border-2 border-teal-300 text-white" : "bg-slate-100 hover:bg-slate-200"}`}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0b4e48] hover:bg-[#136c64] text-white font-extrabold text-sm rounded-lg transition shadow"
                  >
                    Salvar Cadastro de Aluno
                  </button>
                </form>
              </div>

              <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-4 border border-teal-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Icon name="trophy" className="w-6 h-6 text-amber-500" />
                    <h2 className="text-2xl font-extrabold font-brand text-[#0b4e48]">
                      Placar & Ranking
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-600 uppercase">
                      Filtrar:
                    </span>
                    <select
                      value={selectedGradeFilter}
                      onChange={(e) => setSelectedGradeFilter(e.target.value)}
                      className="bg-[#f0f8f7] border border-teal-300 text-[#0b4e48] font-bold text-xs rounded-lg px-2.5 py-1.5 focus:outline-none cursor-pointer"
                    >
                      {uniqueGrades.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade === "Todas" ? "Todas as Turmas" : grade}
                        </option>
                      ))}
                    </select>
                    <span className="text-xs font-bold link-count-badge px-2.5 py-1 rounded-full">
                      {filteredStudents.length} Alunos
                    </span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-700">
                    <thead className="text-xs uppercase bg-[#f0f8f7] text-[#0b4e48] border-b border-teal-200 font-extrabold">
                      <tr>
                        <th className="py-3 px-3">Posição</th>
                        <th className="py-3 px-3">Aluno</th>
                        <th className="py-3 px-3">Turma</th>
                        <th className="py-3 px-3">Pontos Totais</th>
                        <th className="py-3 px-3">Precisão</th>
                        <th className="py-3 px-3 text-right">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {[...filteredStudents]
                        .sort((a, b) => b.totalScore - a.totalScore)
                        .map((s, idx) => {
                          const accuracy =
                            s.totalWords > 0
                              ? ((s.correctWords / s.totalWords) * 100).toFixed(
                                  0,
                                )
                              : 0;
                          return (
                            <tr
                              key={s.id}
                              className={`hover:bg-teal-50/50 transition ${s.id === activeStudentId ? "bg-teal-50 font-semibold" : ""}`}
                            >
                              <td className="py-3 px-3">
                                {idx === 0 && (
                                  <span className="text-xl">🥇</span>
                                )}
                                {idx === 1 && (
                                  <span className="text-xl">🥈</span>
                                )}
                                {idx === 2 && (
                                  <span className="text-xl">🥉</span>
                                )}
                                {idx > 2 && (
                                  <span className="font-mono text-slate-500 font-bold">
                                    #{idx + 1}
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 flex items-center gap-2 text-slate-900 font-bold">
                                <span className="text-xl">{s.avatar}</span>
                                <span>{s.name}</span>
                                {s.id === activeStudentId && (
                                  <span className="text-[10px] bg-[#0b4e48] text-white px-2 py-0.5 rounded-full font-extrabold">
                                    Ativo
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 text-xs text-slate-500">
                                {s.grade}
                              </td>
                              <td className="py-3 px-3 font-extrabold text-amber-600 text-base select-none">
                                {editingStudentId === s.id ? (
                                  <input
                                    type="number"
                                    min="0"
                                    autoFocus
                                    value={editingScoreValue}
                                    onChange={(e) =>
                                      setEditingScoreValue(e.target.value)
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter") {
                                        const newPts = Math.max(
                                          0,
                                          parseInt(editingScoreValue, 10) || 0,
                                        );
                                        setStudents((prev) =>
                                          prev.map((item) =>
                                            item.id === s.id
                                              ? { ...item, totalScore: newPts }
                                              : item,
                                          ),
                                        );
                                        setEditingStudentId(null);
                                        audioFX.playClick();
                                      } else if (e.key === "Escape") {
                                        setEditingStudentId(null);
                                      }
                                    }}
                                    onBlur={() => {
                                      const newPts = Math.max(
                                        0,
                                        parseInt(editingScoreValue, 10) || 0,
                                      );
                                      setStudents((prev) =>
                                        prev.map((item) =>
                                          item.id === s.id
                                            ? { ...item, totalScore: newPts }
                                            : item,
                                        ),
                                      );
                                      setEditingStudentId(null);
                                    }}
                                    className="w-20 px-2 py-0.5 text-sm font-bold border-2 border-[#0b4e48] rounded-md text-[#0b4e48] bg-white focus:outline-none"
                                  />
                                ) : (
                                  <span
                                    onDoubleClick={() => {
                                      setEditingStudentId(s.id);
                                      setEditingScoreValue(
                                        String(s.totalScore),
                                      );
                                    }}
                                    className="cursor-pointer hover:bg-amber-100/70 px-2 py-1 rounded-md transition duration-150 inline-block"
                                    title="Clique duas vezes para editar a pontuação"
                                  >
                                    {s.totalScore} pts
                                  </span>
                                )}
                              </td>
                              <td className="py-3 px-3 text-xs">
                                <span className="text-emerald-700 font-bold">
                                  {accuracy}%
                                </span>
                                <span className="text-slate-400 text-[10px] block">
                                  ({s.correctWords}/{s.totalWords})
                                </span>
                              </td>
                              <td className="py-3 px-3 text-right space-x-2">
                                <button
                                  onClick={() => {
                                    handleSelectStudent(s.id);
                                    audioFX.playClick();
                                  }}
                                  className="px-2.5 py-1 bg-teal-100 hover:bg-[#0b4e48] text-[#0b4e48] hover:text-white rounded-md text-xs font-bold transition"
                                >
                                  Selecionar
                                </button>
                                <button
                                  onClick={() =>
                                    setSelectedStudentForHistory(s)
                                  }
                                  className="p-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md text-xs font-bold transition"
                                  title="Ver Histórico"
                                >
                                  <Icon name="history" className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteStudent(s.id)}
                                  className="p-1 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded-md text-xs font-bold transition"
                                  title="Excluir Aluno"
                                >
                                  <Icon name="trash-2" className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {selectedStudentForHistory && (
              <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="glass-panel p-6 rounded-2xl max-w-lg w-full space-y-4 border border-teal-200">
                  <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {selectedStudentForHistory.avatar}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#0b4e48]">
                          {selectedStudentForHistory.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Histórico Recente de Soletração
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedStudentForHistory(null)}
                      className="text-slate-400 hover:text-slate-700 text-xl font-bold"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                    {selectedStudentForHistory.history &&
                    selectedStudentForHistory.history.length > 0 ? (
                      selectedStudentForHistory.history.map((item, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span>{item.isCorrect ? "✅" : "❌"}</span>
                            <span className="font-bold text-slate-800 font-mono">
                              {item.word}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {item.date}
                            </span>
                          </div>
                          <span
                            className={`font-bold ${item.isCorrect ? "text-amber-600" : "text-slate-400"}`}
                          >
                            {item.isCorrect ? `+${item.points} pts` : "0 pts"}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-slate-500 text-center py-6">
                        Nenhuma soletração registrada para este aluno ainda.
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedStudentForHistory(null)}
                    className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-lg"
                  >
                    Fechar Histórico
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "study" && (
          <div className="glass-panel p-6 rounded-2xl space-y-6 border border-teal-200">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-2xl font-extrabold font-brand text-[#0b4e48]">
                  Dicionário de Soletração
                </h2>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="text-xs font-bold link-count-badge px-3 py-1.5 rounded-full">
                  Total: {wordsList.length} palavras
                </div>
                <button
                  onClick={() => handlePrintGabarito("Todos")}
                  className="px-3 py-1.5 bg-[#0b4e48] hover:bg-[#136c64] text-white text-xs font-bold rounded-lg transition"
                >
                  🖨️ Imprimir por nível
                </button>
              </div>
            </div>

            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
              {groupWordsByDifficulty().map((levelGroup) => (
                <div key={levelGroup.level} className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h3 className="text-lg font-extrabold text-[#0b4e48]">
                      {getDifficultyLabel(levelGroup.level)}
                    </h3>
                    <button
                      onClick={() => handlePrintGabarito(levelGroup.level)}
                      className="px-3 py-1.5 bg-[#0b4e48] hover:bg-[#136c64] text-white text-[10px] font-bold rounded-lg transition"
                    >
                      🖨️ Imprimir {getDifficultyLabel(levelGroup.level)}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {levelGroup.items.map((item, idx) => (
                      <div
                        key={`${levelGroup.level}-${idx}`}
                        className="glass-card p-4 rounded-xl border border-teal-200 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2 gap-2">
                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center justify-center min-w-[36px] h-7 rounded-lg bg-[#0b4e48] text-white text-[10px] font-black">
                                {String(item.number).padStart(2, "0")}
                              </span>
                              <h4 className="text-xl font-bold text-[#0b4e48] tracking-wide">
                                {item.word}
                              </h4>
                            </div>
                          </div>
                          <div className="text-xs text-[#5a2d70] font-semibold mb-1">
                            🏷️ {item.category}
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed mb-2">
                            <strong>Definição:</strong> {item.definition}
                          </p>
                          <p className="text-xs text-slate-500 italic">
                            "{item.example}"
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-teal-100 flex items-center justify-between">
                          <button
                            onClick={() => speakWord(item.word)}
                            className="px-3 py-1.5 bg-[#0b4e48] hover:bg-[#136c64] text-white rounded-md text-xs font-bold flex items-center gap-1.5 transition"
                          >
                            <Icon name="volume-2" className="w-3.5 h-3.5" />{" "}
                            Pronunciar
                          </button>
                          <span className="text-[10px] font-mono text-slate-500">
                            {item.word.length} letras
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "custom" && (
          <div className="glass-panel p-6 rounded-2xl space-y-6 border border-teal-200">
            <div>
              <h2 className="text-2xl font-extrabold font-brand text-[#0b4e48]">
                Adicionar Palavras Personalizadas
              </h2>
            </div>

            <form
              onSubmit={handleAddCustomWord}
              className="glass-card p-5 rounded-xl space-y-4 border border-teal-200"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Palavra
                  </label>
                  <input
                    type="text"
                    required
                    value={newWord.word}
                    onChange={(e) =>
                      setNewWord({ ...newWord, word: e.target.value })
                    }
                    placeholder="Ex: Paralelepípedo"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Dificuldade
                  </label>
                  <select
                    value={newWord.difficulty}
                    onChange={(e) =>
                      setNewWord({ ...newWord, difficulty: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="Extra">Extra</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Categoria Gramatical
                  </label>
                  <input
                    type="text"
                    value={newWord.category}
                    onChange={(e) =>
                      setNewWord({ ...newWord, category: e.target.value })
                    }
                    placeholder="Ex: Substantivo / Adjetivo"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Definição ou Significado
                </label>
                <input
                  type="text"
                  required
                  value={newWord.definition}
                  onChange={(e) =>
                    setNewWord({ ...newWord, definition: e.target.value })
                  }
                  placeholder="Ex: Significado breve da palavra..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Frase de Exemplo (Opcional)
                </label>
                <input
                  type="text"
                  value={newWord.example}
                  onChange={(e) =>
                    setNewWord({ ...newWord, example: e.target.value })
                  }
                  placeholder="Ex: A palavra usada em uma frase completa."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 bg-[#0b4e48] hover:bg-[#136c64] text-white text-sm font-bold rounded-lg transition shadow"
              >
                Salvar Palavra na Lista
              </button>
            </form>

            <form
              onSubmit={handleAddWordList}
              className="glass-card p-5 rounded-xl space-y-4 border border-teal-200"
            >
              <div>
                <h3 className="text-lg font-extrabold text-[#0b4e48]">
                  Adicionar lista por nível
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Cole várias palavras, uma por linha. Também aceitamos
                  separação por vírgula ou ponto e vírgula.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Lista de palavras
                  </label>
                  <textarea
                    required
                    value={wordListText}
                    onChange={(e) => setWordListText(e.target.value)}
                    placeholder={"Exceção\nXícara\nParalisação"}
                    rows={5}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48] resize-y"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nível da lista
                    </label>
                    <select
                      value={wordListDifficulty}
                      onChange={(e) => setWordListDifficulty(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-sm focus:outline-none focus:border-[#0b4e48]"
                    >
                      <option value="1">Nível 1</option>
                      <option value="2">Nível 2</option>
                      <option value="3">Nível 3</option>
                      <option value="Extra">Nível Extra</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-2.5 bg-[#0b4e48] hover:bg-[#136c64] text-white text-sm font-bold rounded-lg transition shadow"
                  >
                    Adicionar lista
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-slate-700 mb-3">
                Sua Lista Cadastrada:
              </h3>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  Palavras numeradas
                </span>
                <div className="flex items-center gap-2 flex-wrap justify-end">
                  <input
                    ref={importFileRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportWordsJson}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => importFileRef.current?.click()}
                    className="px-3 py-1.5 bg-[#5a2d70] hover:bg-[#71398c] text-white text-[10px] font-bold rounded-lg transition"
                  >
                    ⇧ Importar JSON
                  </button>
                  <button
                    onClick={() => handlePrintGabarito("Todos")}
                    className="px-3 py-1.5 bg-[#0b4e48] hover:bg-[#136c64] text-white text-[10px] font-bold rounded-lg transition"
                  >
                    🖨️ Gabarito por nível
                  </button>
                </div>
              </div>
              <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
                {groupWordsByDifficulty().map((levelGroup) => (
                  <div key={levelGroup.level} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold uppercase tracking-wide text-[#0b4e48]">
                        {getDifficultyLabel(levelGroup.level)}
                      </h4>
                      <button
                        onClick={() => handlePrintGabarito(levelGroup.level)}
                        className="px-2 py-1 bg-[#0b4e48] hover:bg-[#136c64] text-white text-[9px] font-bold rounded-md transition"
                      >
                        🖨️ Imprimir
                      </button>
                    </div>

                    {levelGroup.items.map((w, idx) => (
                      <div
                        key={`${levelGroup.level}-${idx}`}
                        className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 text-xs gap-3"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center justify-center min-w-[30px] h-6 rounded-md bg-[#0b4e48] text-white text-[10px] font-black">
                            {String(w.number).padStart(2, "0")}
                          </span>
                          <span className="font-bold text-slate-800 text-sm mr-2 truncate">
                            {w.word}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 hidden sm:inline">
                            ({w.category})
                          </span>
                          <button
                            onClick={() =>
                              handleDeleteWord(
                                wordsList.findIndex(
                                  (item) =>
                                    item.word === w.word &&
                                    item.difficulty === w.difficulty &&
                                    item.definition === w.definition,
                                ),
                              )
                            }
                            className="text-red-600 hover:text-red-700 font-bold p-1 hover:bg-red-50 rounded transition"
                          >
                            Excluir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl space-y-5 border border-teal-200">
              <h2 className="text-xl font-extrabold font-brand text-[#0b4e48]">
                Ajustes do Cronômetro & Regras
              </h2>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#f0f8f7] border border-teal-200">
                <div>
                  <div className="font-bold text-sm text-slate-800">
                    Carregar Estudantes Padrão (data.js)
                  </div>
                  <div className="text-xs text-slate-500">
                    {loadDefaultStudents
                      ? "Exibindo turmas e alunos padrão do sistema"
                      : "Exibindo apenas alunos cadastrados manualmente"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newValue = !loadDefaultStudents;
                    setLoadDefaultStudents(newValue);
                    audioFX.playClick();
                    const defaultList =
                      window.APP_DATA?.DEFAULT_STUDENTS || DEFAULT_STUDENTS;
                    const defaultIds = new Set(defaultList.map((s) => s.id));

                    if (!newValue) {
                      const manualOnly = students.filter(
                        (s) => !defaultIds.has(s.id),
                      );
                      setStudents(manualOnly);
                      if (manualOnly.length === 0) setActiveStudentId("");
                      else if (
                        !manualOnly.some((s) => s.id === activeStudentId)
                      ) {
                        setActiveStudentId(manualOnly[0].id);
                      }
                    } else {
                      const manualOnly = students.filter(
                        (s) => !defaultIds.has(s.id),
                      );
                      const combined = [...defaultList, ...manualOnly];
                      setStudents(combined);
                      if (!activeStudentId && combined.length > 0) {
                        setActiveStudentId(combined[0].id);
                      }
                    }
                  }}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${loadDefaultStudents ? "bg-[#0b4e48] justify-end" : "bg-slate-300 justify-start"}`}
                >
                  <div className="bg-white w-4 h-4 rounded-full shadow"></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[#f0f8f7] border border-teal-200">
                <div>
                  <div className="font-bold text-sm text-slate-800">
                    Ativar Cronômetro de Soletração
                  </div>
                  <div className="text-xs text-slate-500">
                    Quando desativado, o jogador terá tempo ilimitado para
                    digitar
                  </div>
                </div>
                <button
                  onClick={() => {
                    const nextState = !timerEnabled;
                    setTimerEnabled(nextState);
                    audioFX.playClick();
                    if (nextState) {
                      if (gameStatus === "playing") {
                        const initialTime =
                          mode === "timed" ? 15 : timerSeconds;
                        setTimer(initialTime);
                        setIsTimerActive(true);
                      }
                    } else {
                      setIsTimerActive(false);
                    }
                  }}
                  className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition ${timerEnabled ? "bg-[#0b4e48] justify-end" : "bg-slate-300 justify-start"}`}
                >
                  <div className="bg-white w-4 h-4 rounded-full shadow"></div>
                </button>
              </div>

              {timerEnabled && (
                <div className="p-4 rounded-xl bg-[#f0f8f7] border border-teal-200 space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-slate-700">
                      Tempo Limite por Palavra
                    </label>
                    <span className="text-xs text-[#0b4e48] font-mono font-bold">
                      {timerSeconds} segundos
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="60"
                    step="5"
                    value={timerSeconds}
                    onChange={(e) => setTimerSeconds(parseInt(e.target.value))}
                    className="w-full accent-[#0b4e48]"
                  />
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#f0f8f7] border border-teal-200 space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  Comportamento de Repetição de Palavras
                </label>
                <select
                  value={wordRemovalMode}
                  onChange={(e) => {
                    setWordRemovalMode(e.target.value);
                    audioFX.playClick();
                  }}
                  className="w-full px-3 py-2 bg-white border border-teal-300 rounded-lg text-xs font-bold text-[#0b4e48] focus:outline-none cursor-pointer"
                >
                  <option value="correct_only">
                    Remover apenas palavras corretas (não repete as acertadas)
                  </option>
                  <option value="all_used">
                    Não repetir nenhuma palavra usada (remove corretas e
                    incorretas)
                  </option>
                  <option value="never">
                    Permitir repetição (não remove nenhuma palavra)
                  </option>
                </select>
                <p className="text-[11px] text-slate-500">
                  Define se as palavras já soletradas continuam disponíveis no
                  sorteio das próximas rodadas.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#f0f8f7] border border-teal-200 space-y-3">
                <div>
                  <div className="font-bold text-sm text-slate-800">
                    Resetar Palavras Sorteadas
                  </div>
                  <div className="text-xs text-slate-500">
                    Liberar palavras que já foram sorteadas e removidas durante
                    o jogo.
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedGradeFilter !== "Todas" ? (
                    <button
                      type="button"
                      onClick={() =>
                        handleClearUsedWordsForGrade(selectedGradeFilter)
                      }
                      className="px-3 py-2 bg-[#0b4e48] hover:bg-[#136c64] text-white text-xs font-bold rounded-lg transition shadow-sm"
                    >
                      Resetar turma: {selectedGradeFilter} (
                      {(usedWordsByGrade[selectedGradeFilter] || []).length}{" "}
                      usadas)
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500 italic">
                      Selecione uma turma no filtro superior para resetar
                      individualmente.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleClearAllUsedWords}
                    className="px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg transition ml-auto shadow-sm"
                  >
                    Resetar Todas as Turmas
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#f0f8f7] border border-teal-200 space-y-3">
                <div>
                  <div className="font-bold text-sm text-slate-800">
                    Backup & Restauração de Dados
                  </div>
                  <div className="text-xs text-slate-500">
                    Salve um arquivo no computador/celular para nunca perder o
                    placar das turmas.
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0b4e48] hover:bg-[#136c64] text-white text-xs font-bold rounded-lg transition shadow-sm"
                  >
                    <Icon name="download" className="w-3.5 h-3.5" />
                    Baixar Backup (JSON)
                  </button>

                  <input
                    ref={importBackupRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportBackup}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => importBackupRef.current?.click()}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#5a2d70] hover:bg-[#71398c] text-white text-xs font-bold rounded-lg transition shadow-sm"
                  >
                    <Icon name="upload" className="w-3.5 h-3.5" />
                    Restaurar Backup (Upload)
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={strictAccents}
                    onChange={(e) => setStrictAccents(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#136c64]"
                  />
                  <span className="text-xs font-bold text-slate-700">
                    Exigir Acentuação Rígida (Ex: "Exceção" diferente de
                    "Excecao")
                  </span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={soundEnabled}
                    onChange={(e) => setSoundEnabled(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#136c64]"
                  />
                  <span className="text-xs font-bold text-slate-700">
                    Efeitos Sonoros do Jogo
                  </span>
                </label>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-5 border border-teal-200">
              <h2 className="text-xl font-extrabold font-brand text-[#0b4e48]">
                Voz do Narrador (Text-to-Speech)
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Selecione a Voz Sintetizada
                </label>
                <select
                  value={selectedVoice ? selectedVoice.name : ""}
                  onChange={(e) => {
                    const v = voices.find((vo) => vo.name === e.target.value);
                    setSelectedVoice(v);
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-800 text-xs focus:outline-none focus:border-[#0b4e48]"
                >
                  {voices.map((v, i) => (
                    <option key={i} value={v.name}>
                      {v.name} ({v.lang})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Velocidade da Pronúncia
                  </label>
                  <span className="text-xs text-[#0b4e48] font-mono font-bold">
                    {speechRate.toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.2"
                  step="0.05"
                  value={speechRate}
                  onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                  className="w-full accent-[#0b4e48]"
                />
              </div>

              <button
                onClick={() =>
                  speakWord("Testando o sistema de soletração e voz!")
                }
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-bold text-[#0b4e48] transition"
              >
                🔊 Testar Voz Selecionada
              </button>
            </div>
          </div>
        )}
      </main>

      {modalMessage && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-2xl max-w-sm w-full text-center space-y-4 border border-teal-200 shadow-xl">
            <h3 className="text-xl font-bold text-[#0b4e48]">
              {modalMessage.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {modalMessage.body}
            </p>
            <button
              type="button"
              onClick={() => setModalMessage(null)}
              className="w-full py-2.5 bg-[#0b4e48] hover:bg-[#136c64] text-white font-bold text-xs rounded-lg transition active:scale-95"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      <footer className="footer py-4 text-center text-xs text-slate-500 border-t border-teal-200">
        <p>Powered by Anderson's Softwares</p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
