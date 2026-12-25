<!DOCTYPE html>
<html lang="en" class="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Math 154 Ascent — Daily Calculus Climb</title>

  <!-- Google Fonts: Newsreader (alpine editorial serif), Inter (clean UI sans), JetBrains Mono (elevation & math input) -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&display=swap" rel="stylesheet" />

  <!-- KaTeX for crisp LaTeX math typesetting -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js"></script>

  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            serif: ['"Newsreader"', 'Georgia', 'serif'],
            sans: ['"Inter"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            snow: '#F7F8F6',
            alpine: '#1E2A32',
            pine: {
              DEFAULT: '#2E6B56',
              light: '#EAF3EF',
              dark: '#1F4A3B',
            },
            skyaccent: '#3B6E8C',
          },
          animation: {
            'fade-in': 'fadeIn 0.35s ease-out forwards',
            'pop': 'pop 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            'shake': 'shake 0.35s ease-in-out',
            'flag-wave': 'flagWave 1.8s ease-in-out infinite',
          },
          keyframes: {
            fadeIn: {
              '0%': { opacity: '0', transform: 'translateY(8px)' },
              '100%': { opacity: '1', transform: 'translateY(0)' },
            },
            pop: {
              '0%': { opacity: '0', transform: 'scale(0.95)' },
              '100%': { opacity: '1', transform: 'scale(1)' },
            },
            shake: {
              '0%, 100%': { transform: 'translateX(0)' },
              '20%': { transform: 'translateX(-6px)' },
              '40%': { transform: 'translateX(6px)' },
              '60%': { transform: 'translateX(-4px)' },
              '80%': { transform: 'translateX(4px)' },
            },
            flagWave: {
              '0%, 100%': { transform: 'rotate(0deg)' },
              '50%': { transform: 'rotate(6deg)' },
            },
          },
        },
      },
    };
  </script>

  <style>
    body {
      background-color: #F7F8F6;
      color: #1E2A32;
      -webkit-font-smoothing: antialiased;
    }
    .dark body {
      background-color: #0F171D;
      color: #E8EEF2;
    }
    .katex-display {
      margin: 0.65rem 0;
      overflow-x: auto;
      overflow-y: hidden;
      padding: 0.25rem 0;
      max-width: 100%;
    }
    .katex {
      white-space: nowrap;
    }
    /* Smooth transition for the climber marker along the SVG mountain */
    #climberGroup {
      transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #progressTrail {
      transition: stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .summit-flag-cloth {
      transform-origin: left center;
      animation: flagWave 2.2s ease-in-out infinite;
    }
    /* Subtle confetti burst particles */
    .confetti-dot {
      position: fixed;
      width: 8px;
      height: 8px;
      border-radius: 2px;
      pointer-events: none;
      z-index: 60;
      animation: confettiFall 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes confettiFall {
      0% { transform: translate(0, 0) rotate(0deg) scale(1); opacity: 1; }
      100% { transform: translate(var(--dx), var(--dy)) rotate(var(--rot)) scale(0.6); opacity: 0; }
    }
    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(100, 120, 130, 0.28); border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(100, 120, 130, 0.45); }
  </style>
</head>
<body class="font-sans min-h-screen flex flex-col transition-colors duration-200">

  <!-- Toast Notification -->
  <div id="toast" class="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none opacity-0 transition-all duration-300 translate-y-2">
    <div class="bg-[#1E2A32] dark:bg-white text-white dark:text-[#1E2A32] text-sm font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
      <span id="toastText">Copied!</span>
    </div>
  </div>

  <!-- Header -->
  <header class="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F7F8F6]/90 dark:bg-[#0F171D]/90 backdrop-blur-md">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
      <!-- Brand -->
      <button id="brandBtn" class="flex items-center gap-2.5 text-left group focus:outline-none">
        <div class="w-9 h-9 rounded-xl bg-[#2E6B56] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 20h18L14 6l-3.5 6L8 9 3 20z" />
          </svg>
        </div>
        <div>
          <h1 class="font-serif text-xl sm:text-2xl font-bold tracking-tight leading-none text-[#1E2A32] dark:text-white">Math 154 Ascent</h1>
          <p class="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 hidden sm:block">Daily 3-problem calculus climb</p>
        </div>
      </button>

      <!-- Actions -->
      <div class="flex items-center gap-1.5 sm:gap-2">
        <!-- Streak Pill -->
        <button id="openStatsBtn" title="Your Ascent Stats" class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm text-sm font-mono font-semibold transition-all">
          <span>🔥</span>
          <span id="headerStreak">0</span>
        </button>

        <!-- Archive Switcher -->
        <button id="openArchiveBtn" title="Practice Other Days" class="p-2 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" aria-label="Archive">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </button>

        <!-- Instructor Manage Button (Hidden) -->
        <button id="openManageBtn" class="hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1E2A32] dark:bg-white text-white dark:text-[#1E2A32] text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity shadow-sm">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span class="hidden sm:inline">Manage</span>
        </button>

        <!-- Dark Mode Toggle -->
        <button id="themeToggleBtn" title="Toggle Dark Mode" class="p-2 rounded-full hover:bg-slate-200/70 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" aria-label="Toggle theme">
          <svg class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <svg class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Workspace -->
  <main class="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">

    <!-- Archive Banner -->
    <div id="archiveBanner" class="hidden mb-4 px-4 py-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800/60 flex items-center justify-between gap-3 text-sm">
      <div class="flex items-center gap-2 text-sky-900 dark:text-sky-200">
        <span>🗺️</span>
        <span>Practice Mode: <strong id="archiveBannerLabel">Day 1</strong></span>
      </div>
      <button id="returnTodayBtn" class="text-xs font-semibold text-sky-900 dark:text-sky-200 underline underline-offset-2 hover:opacity-80">
        Back to Today
      </button>
    </div>

    <!-- Main Expedition Card -->
    <article id="mainCard" class="bg-white dark:bg-[#162028] rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-[0_10px_35px_rgba(30,42,50,0.06)] dark:shadow-[0_10px_35px_rgba(0,0,0,0.35)] overflow-hidden">

      <!-- ============================================================ -->
      <!-- CENTERPIECE SVG MOUNTAIN ASCENT VISUALIZER                    -->
      <!-- ============================================================ -->
      <div class="relative bg-gradient-to-b from-[#DFECF2] via-[#EDF3F5] to-[#F7F8F6] dark:from-[#162632] dark:via-[#182732] dark:to-[#162028] border-b border-slate-200/70 dark:border-slate-800">
        <!-- Top Overlay Meta -->
        <div class="absolute top-3.5 left-4 right-4 z-10 flex items-start justify-between gap-2 pointer-events-none">
          <div>
            <span id="ascentDayBadge" class="inline-flex items-center gap-1.5 font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-900/80 text-[#1E2A32] dark:text-white border border-slate-200/80 dark:border-slate-700 shadow-sm">
              Ascent #1
            </span>
            <p id="ascentDateLabel" class="text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-1 ml-0.5"></p>
          </div>
          <div class="text-right">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-700 shadow-sm">
              <span class="w-2 h-2 rounded-full bg-[#2E6B56]"></span>
              <span class="font-mono text-xs sm:text-sm font-bold text-[#1E2A32] dark:text-white">
                Elevation: <span id="elevationValue">0</span> / 15.0
              </span>
            </div>
          </div>
        </div>

        <!-- SVG Mountain Scene -->
        <svg id="mountainSvg" viewBox="0 0 640 210" class="w-full h-44 sm:h-52 block" role="img" aria-label="Mountain Ascent progress visualizer">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="transparent" />
              <stop offset="100%" stop-color="transparent" />
            </linearGradient>
            <linearGradient id="mtnBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#B8CCD6" stop-opacity="0.7" />
              <stop offset="100%" stop-color="#D8E4EA" stop-opacity="0.2" />
            </linearGradient>
            <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#7B9AA9" stop-opacity="0.6" />
              <stop offset="100%" stop-color="#A9BFC9" stop-opacity="0.25" />
            </linearGradient>
            <linearGradient id="mtnMain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#35515E" />
              <stop offset="55%" stop-color="#273D47" />
              <stop offset="100%" stop-color="#1E2F38" />
            </linearGradient>
            <linearGradient id="snowCap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="100%" stop-color="#DCE6EB" />
            </linearGradient>
          </defs>

          <!-- Subtle sun/moon disc -->
          <circle cx="525" cy="54" r="24" fill="#FFFFFF" opacity="0.55" />

          <!-- Distant Clouds -->
          <path d="M90 66 h38 a8 8 0 0 0 0-16 a12 12 0 0 0 -22-4 a9 9 0 0 0 -16 6 a7 7 0 0 0 0 14 z" fill="#FFFFFF" opacity="0.45" />
          <path d="M445 84 h32 a7 7 0 0 0 0-14 a10 10 0 0 0 -18-3 a8 8 0 0 0 -14 5 a6 6 0 0 0 0 12 z" fill="#FFFFFF" opacity="0.35" />

          <!-- Far Mountain Range -->
          <polygon points="0,210 95,112 185,172 280,104 375,180 480,118 570,170 640,128 640,210" fill="url(#mtnBack)" />

          <!-- Mid Range Ridge -->
          <polygon points="0,210 130,136 245,190 410,120 530,178 640,145 640,210" fill="url(#mtnMid)" />

          <!-- Main Peak -->
          <polygon points="40,210 320,38 600,210" fill="url(#mtnMain)" />
          <!-- Light/shadow ridge facet -->
          <polygon points="320,38 415,210 600,210" fill="#1A2931" opacity="0.42" />

          <!-- Snow Cap -->
          <polygon points="320,38 256,80 282,76 302,94 322,78 344,92 364,74 384,82" fill="url(#snowCap)" />

          <!-- Subtle Pine silhouettes at Base Camp -->
          <g fill="#2E6B56" opacity="0.85">
            <polygon points="64,210 72,188 80,210" />
            <polygon points="82,210 92,182 102,210" />
            <polygon points="535,210 544,186 553,210" />
            <polygon points="552,210 562,180 572,210" />
          </g>

          <!-- Dotted Full Route Trail from Base (95, 194) to Summit (320, 44) -->
          <path
            id="fullTrail"
            d="M 95 194 C 145 186, 155 154, 195 148 C 235 142, 225 114, 265 104 C 295 96, 300 68, 320 44"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.5"
            stroke-dasharray="5 6"
            stroke-linecap="round"
            opacity="0.4"
          />

          <!-- Completed Progress Trail -->
          <path
            id="progressTrail"
            d="M 95 194 C 145 186, 155 154, 195 148 C 235 142, 225 114, 265 104 C 295 96, 300 68, 320 44"
            fill="none"
            stroke="#6EE7B7"
            stroke-width="3.5"
            stroke-linecap="round"
          />

          <!-- Small Summit Peak Pole (always at top) -->
          <g transform="translate(320, 42)">
            <line x1="0" y1="2" x2="0" y2="-16" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.65" />
            <polygon id="summitFlag" points="0,-16 14,-11 0,-6" fill="#2E6B56" class="opacity-40 transition-opacity duration-500" />
          </g>

          <!-- Climber Marker Group (dynamically translated along the trail) -->
          <g id="climberGroup" transform="translate(95, 194)">
            <!-- Soft glow ring -->
            <circle cx="0" cy="-2" r="13" fill="#6EE7B7" opacity="0.28" />
            <!-- Pin body -->
            <circle cx="0" cy="-2" r="8" fill="#2E6B56" stroke="#FFFFFF" stroke-width="2.2" />
            <!-- Little hiker dot / flag -->
            <circle cx="0" cy="-2" r="2.6" fill="#FFFFFF" />
          </g>

          <!-- Elevation Tick Labels -->
          <text x="95" y="206" text-anchor="middle" fill="#DCE6EB" font-size="9" font-family="JetBrains Mono, monospace">BASE (0)</text>
          <text x="320" y="22" text-anchor="middle" fill="#3B6E8C" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace">SUMMIT (15)</text>
        </svg>
      </div>

      <!-- ============================================================ -->
      <!-- 3-STEP STAGE PROGRESS BAR                                     -->
      <!-- ============================================================ -->
      <div class="px-6 sm:px-8 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800/80">
        <div class="grid grid-cols-3 gap-2 sm:gap-3" id="stageTabs">
          <!-- Dynamically populated -->
        </div>
      </div>

      <!-- ============================================================ -->
      <!-- ACTIVE PROBLEM VIEW                                           -->
      <!-- ============================================================ -->
      <div id="problemSection" class="px-6 sm:px-8 py-6 sm:py-8">
        <!-- Stage Title + Potential Points Pill -->
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <span id="stageLabel" class="text-xs font-mono font-bold uppercase tracking-wider text-[#2E6B56] dark:text-emerald-400">Problem 1 of 3 &bull; Warm-Up</span>
          </div>
          <div id="potentialPointsPill" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 text-xs font-mono font-bold text-[#2E6B56] dark:text-emerald-300">
            <span>Worth</span>
            <span id="potentialPointsValue">5</span>
            <span id="potentialPointsUnit">pts</span>
          </div>
        </div>

        <!-- Prompt & Math Box -->
        <div id="promptBox" class="w-full py-7 px-4 sm:px-6 rounded-2xl bg-[#F7F8F6] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-center text-base sm:text-lg leading-relaxed text-[#1E2A32] dark:text-slate-100 min-h-[120px] content-center overflow-x-auto">
          <!-- KaTeX rendered here -->
        </div>

        <!-- Hint Status / Unlockable Hint Box -->
        <div class="mt-4">
          <div id="hintLockedBar" class="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
            <span class="flex items-center gap-2">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span id="hintLockedText">Hint unlocks after 2 incorrect guesses (2 remaining)</span>
            </span>
          </div>

          <button id="revealHintBtn" type="button" class="hidden w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-200 text-xs font-semibold hover:bg-amber-100/70 dark:hover:bg-amber-950/50 transition-colors">
            <span>💡</span>
            <span id="revealHintLabel">Show Unlocked Hint</span>
          </button>

          <div id="hintContentBox" class="hidden mt-2.5 p-4 rounded-2xl bg-amber-50/75 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 text-sm text-amber-900 dark:text-amber-100 animate-fade-in">
            <p class="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300 mb-1">Hint</p>
            <div id="hintText" class="leading-relaxed"></div>
          </div>
        </div>

        <!-- Answer Form -->
        <form id="answerForm" class="mt-5 space-y-3">
          <div class="flex flex-col sm:flex-row gap-2.5">
            <input
              id="answerInput"
              type="text"
              autocomplete="off"
              placeholder="Enter your answer (e.g. 4, -1/2, 3x^2)..."
              class="flex-1 px-4 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-[#1E2A32] dark:text-white font-mono text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2E6B56]/40 focus:border-[#2E6B56] transition-all"
            />
            <button
              id="submitBtn"
              type="submit"
              class="px-7 py-3.5 rounded-2xl bg-[#2E6B56] hover:bg-[#245745] text-white font-semibold text-sm shadow-sm active:scale-[0.98] transition-all shrink-0"
            >
              Submit Guess
            </button>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 px-1">
            <span>Spaces &amp; case are ignored.</span>
            <span id="wrongCounterLabel" class="font-mono">Incorrect guesses: 0</span>
          </div>
        </form>

        <!-- Inline Feedback Banner -->
        <div id="feedbackBanner" class="hidden mt-4 p-4 rounded-2xl text-sm font-medium animate-pop"></div>

        <!-- Worked Solution Panel (shown after solving this stage) -->
        <!-- Worked Solution Panel (shown after solving this stage) -->
        <div id="solutionPanel" class="hidden mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 animate-fade-in">
          <div class="mb-5 flex justify-end">
            <button id="nextStageBtn" type="button" class="px-6 py-2.5 rounded-xl bg-[#1E2A32] dark:bg-white text-white dark:text-[#1E2A32] font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm">
              Next Problem &rarr;
            </button>
          </div>

          <div class="flex items-center justify-between gap-2 mb-3">
            <h3 class="font-serif text-lg font-bold text-[#1E2A32] dark:text-white">Worked Solution</h3>
            <span id="earnedBadge" class="font-mono text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-[#2E6B56] dark:bg-emerald-950 dark:text-emerald-300"></span>
          </div>
          <div class="mb-2.5 text-sm text-slate-600 dark:text-slate-300">
            Answer: <span id="officialAnswer" class="font-mono font-semibold text-[#1E2A32] dark:text-white bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded"></span>
          </div>
          <div id="solutionBody" class="p-4 rounded-2xl bg-[#F7F8F6] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200"></div>
        </div>

      <!-- ============================================================ -->
      <!-- COMPLETION SUMMARY VIEW (after all 3 solved)                  -->
      <!-- ============================================================ -->
      <div id="completionSection" class="hidden px-6 sm:px-8 py-8 text-center animate-fade-in">
        <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-3xl mb-3">
          🏔️
        </div>
        <h2 class="font-serif text-2xl sm:text-3xl font-bold text-[#1E2A32] dark:text-white">Summit Reached!</h2>
        <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">You completed all 3 problems in <span id="compDayLabel">Math 154 Ascent #1</span>.</p>

        <div class="mt-6 inline-flex flex-col items-center px-8 py-4 rounded-2xl bg-[#F7F8F6] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800">
          <span class="text-xs font-mono uppercase tracking-wider text-slate-500">Your Peak Score</span>
          <span class="font-mono text-4xl font-bold text-[#2E6B56] dark:text-emerald-400 mt-1">
            <span id="compTotalScore">0</span><span class="text-lg text-slate-400"> / 15</span>
          </span>
        </div>

        <!-- Breakdown of 3 problems -->
        <div id="compBreakdown" class="mt-6 grid grid-cols-3 gap-2.5 text-center">
          <!-- Populated dynamically -->
        </div>

        <!-- Share & Actions -->
        <div class="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button id="shareResultsBtn" type="button" class="w-full sm:w-auto px-7 py-3 rounded-2xl bg-[#2E6B56] hover:bg-[#245745] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share Results
          </button>
          <button id="reviewSolutionsBtn" type="button" class="w-full sm:w-auto px-5 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            Review Solutions
          </button>
        </div>

        <!-- Preview of Shareable Text -->
        <pre id="sharePreviewBox" class="mt-5 mx-auto max-w-md p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-600 dark:text-slate-300 text-left whitespace-pre-wrap"></pre>
      </div>
    </article>

    <!-- Bottom Streak Stats Strip -->
    <div class="mt-5 grid grid-cols-3 gap-3 text-center">
      <div class="bg-white/80 dark:bg-[#162028]/80 rounded-2xl border border-slate-200/70 dark:border-slate-800 p-3.5">
        <div id="miniStreak" class="font-mono text-xl sm:text-2xl font-bold">0</div>
        <div class="text-[11px] uppercase tracking-wider text-slate-500 mt-0.5">Streak</div>
      </div>
      <div class="bg-white/80 dark:bg-[#162028]/80 rounded-2xl border border-slate-200/70 dark:border-slate-800 p-3.5">
        <div id="miniMaxStreak" class="font-mono text-xl sm:text-2xl font-bold">0</div>
        <div class="text-[11px] uppercase tracking-wider text-slate-500 mt-0.5">Best Streak</div>
      </div>
      <div class="bg-white/80 dark:bg-[#162028]/80 rounded-2xl border border-slate-200/70 dark:border-slate-800 p-3.5">
        <div id="miniTotalAscents" class="font-mono text-xl sm:text-2xl font-bold">0</div>
        <div class="text-[11px] uppercase tracking-wider text-slate-500 mt-0.5">Ascents</div>
      </div>
    </div>
  </main>

  <!-- ============================================================ -->
  <!-- STATS MODAL                                                   -->
  <!-- ============================================================ -->
  <div id="statsModal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
    <div class="bg-white dark:bg-[#162028] w-full max-w-sm rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-pop">
      <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <h2 class="font-serif text-xl font-bold">Climbing Stats</h2>
        <button id="closeStatsBtn" class="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">✕</button>
      </div>
      <div class="p-6">
        <div class="grid grid-cols-3 gap-3 text-center mb-5">
          <div>
            <div id="statTotal" class="font-mono text-3xl font-bold">0</div>
            <div class="text-xs text-slate-500 mt-1">Ascents</div>
          </div>
          <div>
            <div id="statStreak" class="font-mono text-3xl font-bold text-orange-500">0</div>
            <div class="text-xs text-slate-500 mt-1">Streak</div>
          </div>
          <div>
            <div id="statMax" class="font-mono text-3xl font-bold">0</div>
            <div class="text-xs text-slate-500 mt-1">Best</div>
          </div>
        </div>
        <p class="text-xs text-center text-slate-500 dark:text-slate-400 leading-relaxed">
          Complete all 3 problems each day to keep your streak alive, regardless of how many tries it takes!
        </p>
      </div>
    </div>
  </div>

  <!-- ============================================================ -->
  <!-- ARCHIVE MODAL                                                 -->
  <!-- ============================================================ -->
  <div id="archiveModal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
    <div class="bg-white dark:bg-[#162028] w-full max-w-md max-h-[80vh] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-pop">
      <div class="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <h2 class="font-serif text-xl font-bold">Practice Archive</h2>
        <button id="closeArchiveBtn" class="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">✕</button>
      </div>
      <div id="archiveList" class="p-4 overflow-y-auto space-y-2"></div>
    </div>
  </div>

  <!-- ============================================================ -->
  <!-- INSTRUCTOR QUESTION MANAGER MODAL                             -->
  <!-- ============================================================ -->
  <div id="manageModal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/50 backdrop-blur-sm">
    <div class="bg-white dark:bg-[#162028] w-full max-w-3xl max-h-[90vh] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-pop">
      <!-- Modal Header -->
      <div class="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
        <div>
          <h2 class="font-serif text-xl sm:text-2xl font-bold">Instructor Question Manager</h2>
          <p class="text-xs text-slate-500 dark:text-slate-400">Customize daily 3-problem sets with live KaTeX preview. Export JSON to share or host.</p>
        </div>
        <button id="closeManageBtn" class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">✕</button>
      </div>

      <!-- Toolbar -->
      <div class="px-6 py-3 bg-[#F7F8F6] dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div class="flex flex-wrap items-center gap-2">
          <button id="addSetBtn" class="px-3.5 py-1.5 rounded-xl bg-[#2E6B56] text-white text-xs sm:text-sm font-semibold hover:bg-[#245745] transition-colors">
            + New Daily Set
          </button>
          <button id="exportJsonBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700">
            Export JSON
          </button>
          <button id="importJsonBtn" class="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700">
            Import JSON
          </button>
          <input id="importFileInput" type="file" accept=".json" class="hidden" />
        </div>
        <button id="resetDefaultsBtn" class="text-xs font-medium text-slate-500 hover:text-red-600 dark:hover:text-red-400">
          Reset Defaults
        </button>
      </div>

      <!-- Modal Scrollable Body -->
      <div class="flex-1 overflow-y-auto p-6 space-y-5">
        <!-- Edit Set Form (hidden until adding/editing) -->
        <form id="setEditorForm" class="hidden p-5 rounded-2xl bg-[#F7F8F6] dark:bg-slate-900/60 border-2 border-[#2E6B56]/30 space-y-5">
          <input type="hidden" id="editSetIndex" value="-1" />
          <div class="flex items-center justify-between">
            <h3 id="setEditorTitle" class="font-serif text-lg font-bold">Edit Daily Set</h3>
            <button type="button" id="cancelSetEditBtn" class="text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">Cancel</button>
          </div>
          <div>
            <label class="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Set Title / Theme</label>
            <input id="setTitleInput" type="text" required placeholder="e.g. Day 1: Limits & Basic Rules" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm" />
          </div>

          <div id="setProblemsEditorContainer" class="space-y-4">
            <!-- 3 problem editors injected dynamically -->
          </div>

          <div class="flex justify-end gap-2">
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-[#2E6B56] hover:bg-[#245745] text-white font-semibold text-sm shadow-sm">
              Save Daily Set
            </button>
          </div>
        </form>

        <!-- List of Sets -->
        <div id="setsListContainer" class="space-y-3"></div>
      </div>
    </div>
  </div>

  <footer class="py-6 text-center text-xs text-slate-400 dark:text-slate-600">
    Math 154 Ascent &bull; First-Year Calculus Daily Practice
  </footer>

  <script src="questions.js"></script>
  <script>
    // =========================================================================
    // 1. QUESTION BANK (loaded from questions.js) (Replace this array with exported JSON)
    // =========================================================================
    // DEFAULT_SETS is loaded from questions.js

    // =========================================================================
    // 2. EXACT SCORING FORMULA & HELPERS
    // =========================================================================
    // wrong = 0 -> 5
    // wrong = 1 -> 4
    // wrong = 2 -> 3
    // wrong = 3 -> 2
    // wrong >= 3 -> 1 + 0.5^(wrong - 3)   (e.g., 4 -> 1.5, 5 -> 1.25, 6 -> 1.125...)
    function getPotentialPoints(wrongCount) {
      if (wrongCount === 0) return 5;
      if (wrongCount === 1) return 4;
      if (wrongCount === 2) return 3;
      return 1 + Math.pow(0.5, wrongCount - 3);
    }

    function formatScore(val) {
      // Clean formatting without unnecessary trailing zeros (up to 4 decimals for small fractions)
      return Number(val.toFixed(4)).toString();
    }

    function normalizeAnswer(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/\s+/g, '')
        .replace(/[()]/g, '')
        .replace(/^\+/, '');
    }

    const STORAGE_KEYS = {
      SETS: 'math154_ascent_sets_v1',
      STATS: 'math154_ascent_stats_v1',
      PROGRESS: 'math154_ascent_progress_v1',
      THEME: 'math154_ascent_theme_v1',
    };

    const EPOCH_DATE = new Date('2027-01-04T00:00:00'); // Anchor date for Ascent #1

    function getLocalDateKey(date = new Date()) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function getAscentNumber(date = new Date()) {
      const todayStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const diff = Math.floor((todayStart - EPOCH_DATE) / 86400000) + 1;
      return Math.max(1, diff);
    }

    function loadSets() {
      // Always read directly from questions.js so students get your latest edits immediately
      return JSON.parse(JSON.stringify(DEFAULT_SETS));
    }

    function saveSets(sets) {
      localStorage.setItem(STORAGE_KEYS.SETS, JSON.stringify(sets));
    }

    function loadStats() {
      try {
        const s = localStorage.getItem(STORAGE_KEYS.STATS);
        if (s) return JSON.parse(s);
      } catch (e) {}
      return { currentStreak: 0, maxStreak: 0, totalAscents: 0, lastCompletedDate: null };
    }

    function saveStats(stats) {
      localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    }

    function loadAllProgress() {
      try {
        const s = localStorage.getItem(STORAGE_KEYS.PROGRESS);
        if (s) return JSON.parse(s);
      } catch (e) {}
      return {};
    }

    function saveAllProgress(map) {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(map));
    }

    let dailySets = loadSets();
    let stats = loadStats();
    let allProgress = loadAllProgress();

    const todayKey = getLocalDateKey();
    const todayAscentNumber = getAscentNumber();
    const todaySetIndex = (todayAscentNumber - 1) % dailySets.length;

    let activeSetIndex = todaySetIndex;
    let isArchiveMode = false;
    let activeStageIndex = 0; // 0, 1, or 2
    let showSummaryOverride = false;

    function getCurrentProgressKey() {
      return isArchiveMode ? `archive_${dailySets[activeSetIndex].id}` : `daily_${todayKey}`;
    }

    function getDayState() {
      const key = getCurrentProgressKey();
      if (!allProgress[key]) {
        allProgress[key] = {
          completed: false,
          stages: [
            { wrong: 0, solved: false, score: 0, hintOpened: false },
            { wrong: 0, solved: false, score: 0, hintOpened: false },
            { wrong: 0, solved: false, score: 0, hintOpened: false },
          ],
        };
      }
      return allProgress[key];
    }

    // =========================================================================
    // 3. UI UTILITIES (KaTeX, Toast, Theme, Mountain SVG, Confetti)
    // =========================================================================
    let toastTimer;
    function showToast(msg) {
      const el = document.getElementById('toast');
      document.getElementById('toastText').textContent = msg;
      el.classList.remove('opacity-0', 'translate-y-2');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-2');
      }, 2400);
    }

    function renderMathIn(el) {
      if (!el || typeof renderMathInElement !== 'function') return;
      try {
        renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
          ],
          throwOnError: false,
        });
      } catch (e) {}
    }

    function applyTheme(theme) {
      document.documentElement.classList.toggle('dark', theme === 'dark');
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(savedTheme);

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
    });

    // Update SVG Mountain Trail & Climber Marker
    function updateMountain(totalScore, isAllComplete) {
      const clamped = Math.max(0, Math.min(15, totalScore));
      const fraction = clamped / 15;

      document.getElementById('elevationValue').textContent = formatScore(clamped);

      const trail = document.getElementById('progressTrail');
      const climber = document.getElementById('climberGroup');
      const flag = document.getElementById('summitFlag');

      if (!trail || typeof trail.getTotalLength !== 'function') return;
      const len = trail.getTotalLength();
      trail.style.strokeDasharray = len;
      trail.style.strokeDashoffset = len * (1 - fraction);

      const pt = trail.getPointAtLength(len * fraction);
      climber.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

      if (isAllComplete) {
        flag.classList.remove('opacity-40');
        flag.classList.add('opacity-100', 'summit-flag-cloth');
      } else {
        flag.classList.add('opacity-40');
        flag.classList.remove('opacity-100', 'summit-flag-cloth');
      }
    }

    function launchConfetti() {
      const colors = ['#2E6B56', '#6EE7B7', '#3B6E8C', '#F59E0B', '#E2E8F0'];
      const originX = window.innerWidth / 2;
      const originY = 200;
      for (let i = 0; i < 28; i++) {
        const dot = document.createElement('div');
        dot.className = 'confetti-dot';
        dot.style.left = `${originX}px`;
        dot.style.top = `${originY}px`;
        dot.style.backgroundColor = colors[i % colors.length];
        const angle = Math.random() * Math.PI * 2;
        const dist = 60 + Math.random() * 140;
        dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        dot.style.setProperty('--dy', `${Math.sin(angle) * dist + 50}px`);
        dot.style.setProperty('--rot', `${(Math.random() - 0.5) * 540}deg`);
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 1700);
      }
    }
// Tiny happy ding (no audio files needed)
// Lower, softer ding for an incorrect guess (E4)
function playWrongDing() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(329.63, ctx.currentTime); // E4 (lower tone)
    gain.gain.setValueAtTime(0.11, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
}

// Bright, happy double-ding for a correct guess (G5 -> C6)
function playCorrectDing() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [783.99, 1046.50]; // G5 -> C6

    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  } catch (e) {}
}

// Short 3-note happy jingle (C5 - E5 - G5)
function playSummitJingle() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5

    notes.forEach((freq, i) => {
      const start = ctx.currentTime + i * 0.14;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  } catch (e) {}
}
    // =========================================================================
    // 4. CORE RENDERING LOGIC
    // =========================================================================
    function updateStatsUI() {
      document.getElementById('headerStreak').textContent = stats.currentStreak;
      document.getElementById('miniStreak').textContent = stats.currentStreak;
      document.getElementById('miniMaxStreak').textContent = stats.maxStreak;
      document.getElementById('miniTotalAscents').textContent = stats.totalAscents;
      document.getElementById('statStreak').textContent = stats.currentStreak;
      document.getElementById('statMax').textContent = stats.maxStreak;
      document.getElementById('statTotal').textContent = stats.totalAscents;
    }

    function renderApp() {
      const set = dailySets[activeSetIndex];
      const dayState = getDayState();
      const totalScore = dayState.stages.reduce((sum, st) => sum + (st.solved ? st.score : 0), 0);
      const allSolved = dayState.stages.every(st => st.solved);

      // Banners & Header
      document.getElementById('archiveBanner').classList.toggle('hidden', !isArchiveMode);
      document.getElementById('archiveBannerLabel').textContent = set.title || `Set #${activeSetIndex + 1}`;
      document.getElementById('ascentDayBadge').textContent = isArchiveMode
        ? `Practice Set #${activeSetIndex + 1}`
        : `Ascent #${todayAscentNumber}`;
      document.getElementById('ascentDateLabel').textContent = isArchiveMode
        ? (set.title || '')
        : new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

      // Update Mountain SVG
      updateMountain(totalScore, allSolved);
      updateStatsUI();

      // Render 3 Stage Tabs
      const tabsEl = document.getElementById('stageTabs');
      tabsEl.innerHTML = '';
      set.problems.forEach((prob, idx) => {
        const st = dayState.stages[idx];
        const isCurrent = (idx === activeStageIndex) && !(allSolved && !showSummaryOverride);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `px-2.5 py-2 rounded-xl border text-left transition-all ${
          st.solved
            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-[#2E6B56] dark:text-emerald-300'
            : idx === activeStageIndex
              ? 'bg-[#1E2A32] dark:bg-white border-[#1E2A32] dark:border-white text-white dark:text-[#1E2A32] shadow-sm'
              : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300'
        }`;
        btn.innerHTML = `
          <div class="flex items-center justify-between text-[11px] font-mono font-bold">
            <span>#${idx + 1}</span>
            <span>${st.solved ? `+${formatScore(st.score)}` : `${formatScore(getPotentialPoints(st.wrong))}p`}</span>
          </div>
          <div class="text-[11px] truncate opacity-85 mt-0.5">${prob.stage || `Problem ${idx + 1}`}</div>
        `;
        btn.addEventListener('click', () => {
          activeStageIndex = idx;
          showSummaryOverride = true;
          renderApp();
        });
        tabsEl.appendChild(btn);
      });

      // Toggle Problem View vs Completion View
      const problemSec = document.getElementById('problemSection');
      const compSec = document.getElementById('completionSection');

      if (allSolved && !showSummaryOverride) {
        problemSec.classList.add('hidden');
        compSec.classList.remove('hidden');
        renderCompletionSummary(set, dayState, totalScore);
      } else {
        compSec.classList.add('hidden');
        problemSec.classList.remove('hidden');
        renderActiveProblem(set.problems[activeStageIndex], dayState.stages[activeStageIndex], activeStageIndex);
      }
    }

    function renderActiveProblem(problem, stageState, idx) {
      document.getElementById('stageLabel').textContent = `Problem ${idx + 1} of 3 • ${problem.stage || 'Climb'}`;

      const potential = getPotentialPoints(stageState.wrong);
      document.getElementById('potentialPointsValue').textContent = formatScore(potential);
      document.getElementById('potentialPointsUnit').textContent = potential === 1 ? 'pt' : 'pts';
      document.getElementById('wrongCounterLabel').textContent = `Incorrect guesses: ${stageState.wrong}`;

      const promptBox = document.getElementById('promptBox');
      promptBox.innerHTML = (problem.prompt || '').replace(/\n/g, '<br/>');
      renderMathIn(promptBox);

      // Hint Unlock Rule (strictly locked until wrong >= 2)
      const hintLockedBar = document.getElementById('hintLockedBar');
      const revealHintBtn = document.getElementById('revealHintBtn');
      const hintContentBox = document.getElementById('hintContentBox');
      const hasHint = Boolean(problem.hint && problem.hint.trim());

      if (!hasHint) {
        hintLockedBar.classList.add('hidden');
        revealHintBtn.classList.add('hidden');
        hintContentBox.classList.add('hidden');
      } else if (stageState.wrong < 2 && !stageState.solved) {
        const remaining = 2 - stageState.wrong;
        hintLockedBar.classList.remove('hidden');
        document.getElementById('hintLockedText').textContent =
          `Hint unlocks after 2 incorrect guesses (${remaining} remaining)`;
        revealHintBtn.classList.add('hidden');
        hintContentBox.classList.add('hidden');
      } else {
        hintLockedBar.classList.add('hidden');
        revealHintBtn.classList.remove('hidden');
        document.getElementById('hintText').innerHTML = (problem.hint || '').replace(/\n/g, '<br/>');
        renderMathIn(document.getElementById('hintText'));
        hintContentBox.classList.toggle('hidden', !stageState.hintOpened);
        document.getElementById('revealHintLabel').textContent = stageState.hintOpened ? 'Hide Hint' : 'Show Unlocked Hint';
      }

      // Reset Feedback & Input
      const banner = document.getElementById('feedbackBanner');
      banner.classList.add('hidden');
      const answerForm = document.getElementById('answerForm');
      const answerInput = document.getElementById('answerInput');
      const solutionPanel = document.getElementById('solutionPanel');

      if (stageState.solved) {
        answerForm.classList.add('hidden');
        solutionPanel.classList.remove('hidden');
        document.getElementById('earnedBadge').textContent = `+${formatScore(stageState.score)} pts earned`;
        document.getElementById('officialAnswer').textContent = (problem.answers && problem.answers[0]) || '';
        const solBody = document.getElementById('solutionBody');
        solBody.innerHTML = (problem.solution || '').replace(/\n/g, '<br/>');
        renderMathIn(solBody);

        const nextBtn = document.getElementById('nextStageBtn');
        const allDone = getDayState().stages.every(s => s.solved);
        if (allDone) {
          nextBtn.textContent = 'View Summit Summary →';
        } else {
          nextBtn.textContent = idx < 2 ? 'Next Problem →' : 'View Remaining Problem →';
        }
      } else {
        answerForm.classList.remove('hidden');
        solutionPanel.classList.add('hidden');
        answerInput.value = '';
        setTimeout(() => answerInput.focus(), 50);
      }
    }

    function getScoreSquare(score) {
      if (score >= 5) return '🟩';
      if (score >= 4) return '🟦';
      if (score >= 3) return '🟨';
      if (score >= 2) return '🟧';
      return '🟥';
    }

    function renderCompletionSummary(set, dayState, totalScore) {
      const label = isArchiveMode ? `Practice Set #${activeSetIndex + 1}` : `Math 154 Ascent #${todayAscentNumber}`;
      document.getElementById('compDayLabel').textContent = label;
      document.getElementById('compTotalScore').textContent = formatScore(totalScore);

      const bd = document.getElementById('compBreakdown');
      bd.innerHTML = '';
      dayState.stages.forEach((st, idx) => {
        const div = document.createElement('div');
        div.className = 'p-3 rounded-2xl bg-[#F7F8F6] dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800';
        div.innerHTML = `
          <div class="text-[11px] font-mono text-slate-500">Problem ${idx + 1}</div>
          <div class="font-mono text-lg font-bold text-[#2E6B56] dark:text-emerald-400 mt-0.5">${formatScore(st.score)}</div>
          <div class="text-[10px] text-slate-400">${st.wrong === 0 ? '1st try' : `${st.wrong + 1} tries`}</div>
        `;
        bd.appendChild(div);
      });

      const shareText = getShareText(totalScore);
      document.getElementById('sharePreviewBox').textContent = shareText;
    }

    function getShareText(totalScore) {
      const num = isArchiveMode ? (activeSetIndex + 1) : todayAscentNumber;
      const dayState = getDayState();
      const squares = dayState.stages.map(st => getScoreSquare(st.score)).join('');
      return `Math 154 Ascent #${num}\nMy peak: ${formatScore(totalScore)}\n${squares}\nTry out your climb at https://rwmorrill.github.io/math154-ascent/\n⛰️⛰️⛰️⛰️⛰️⛰️`;
    }

    // Hint Button Toggle
    document.getElementById('revealHintBtn').addEventListener('click', () => {
      const dayState = getDayState();
      const st = dayState.stages[activeStageIndex];
      st.hintOpened = !st.hintOpened;
      saveAllProgress(allProgress);
      renderApp();
    });

    // Answer Submission
    document.getElementById('answerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = document.getElementById('answerInput').value.trim();
      if (!raw) {
        showToast('Enter an answer first.');
        return;
      }

      const set = dailySets[activeSetIndex];
      const prob = set.problems[activeStageIndex];
      const dayState = getDayState();
      const st = dayState.stages[activeStageIndex];
      if (st.solved) return;

      const norm = normalizeAnswer(raw);
      const accepted = (prob.answers || []).map(normalizeAnswer);
      const isCorrect = accepted.includes(norm);

      if (isCorrect) {
        const earned = getPotentialPoints(st.wrong);
        st.solved = true;
        st.score = earned;
        playCorrectDing();

        // Check if all 3 are now complete
        const allDone = dayState.stages.every(s => s.solved);
        if (allDone && !dayState.completed) {
          dayState.completed = true;
          if (!isArchiveMode) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yKey = getLocalDateKey(yesterday);
            if (stats.lastCompletedDate === yKey) {
              stats.currentStreak += 1;
            } else if (stats.lastCompletedDate !== todayKey) {
              stats.currentStreak = 1;
            }
            stats.maxStreak = Math.max(stats.maxStreak, stats.currentStreak);
            stats.totalAscents += 1;
            stats.lastCompletedDate = todayKey;
            saveStats(stats);
          }
          launchConfetti();
        }

        saveAllProgress(allProgress);
        showSummaryOverride = true; // show solution panel briefly first
        renderApp();

        const banner = document.getElementById('feedbackBanner');
        banner.className = 'mt-4 p-4 rounded-2xl text-sm font-medium bg-emerald-50 text-[#2E6B56] dark:bg-emerald-950/40 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 animate-pop';
        banner.innerHTML = `✅ <strong>Correct!</strong> You climbed <strong>+${formatScore(earned)} pts</strong> higher.`;
        banner.classList.remove('hidden');
      } else {
        st.wrong += 1;
        playWrongDing(); 
        saveAllProgress(allProgress);

        const card = document.getElementById('mainCard');
        card.classList.remove('animate-shake');
        void card.offsetWidth;
        card.classList.add('animate-shake');

        renderApp();
        const banner = document.getElementById('feedbackBanner');
        banner.className = 'mt-4 p-4 rounded-2xl text-sm font-medium bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 border border-red-200 dark:border-red-800 animate-fade-in';
        const nextPts = formatScore(getPotentialPoints(st.wrong));
        banner.innerHTML = st.wrong === 2
          ? `Not quite! <strong>Hint unlocked</strong> above. Next correct guess is worth <strong>${nextPts} pts</strong>.`
          : `Not quite — try again! Next correct guess is worth <strong>${nextPts} pts</strong>.`;
        banner.classList.remove('hidden');
      }
    });

    // Next Problem / View Summary Button
    document.getElementById('nextStageBtn').addEventListener('click', () => {
  const dayState = getDayState();
  const nextUnsolved = dayState.stages.findIndex(s => !s.solved);
  if (nextUnsolved !== -1) {
    activeStageIndex = nextUnsolved;
    showSummaryOverride = false;
  } else {
    showSummaryOverride = false; // show completion screen
    launchConfetti();
    playSummitJingle();
  }
  renderApp();
});

    // Review Solutions from Completion screen
    document.getElementById('reviewSolutionsBtn').addEventListener('click', () => {
      activeStageIndex = 0;
      showSummaryOverride = true;
      renderApp();
    });

    // Share Results (Exact Requested Format)
    document.getElementById('shareResultsBtn').addEventListener('click', () => {
      const dayState = getDayState();
      const totalScore = dayState.stages.reduce((s, st) => s + (st.solved ? st.score : 0), 0);
      const text = getShareText(totalScore);

      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast('Copied results to clipboard!');
      } catch (e) {
        showToast('Could not copy automatically.');
      }
      document.body.removeChild(ta);
    });

    // =========================================================================
    // 5. STATS & ARCHIVE MODALS
    // =========================================================================
    document.getElementById('openStatsBtn').addEventListener('click', () => {
      updateStatsUI();
      document.getElementById('statsModal').classList.remove('hidden');
    });
    document.getElementById('closeStatsBtn').addEventListener('click', () => {
      document.getElementById('statsModal').classList.add('hidden');
    });

    document.getElementById('openArchiveBtn').addEventListener('click', () => {
      const list = document.getElementById('archiveList');
      list.innerHTML = '';
      dailySets.forEach((s, idx) => {
        const key = idx === todaySetIndex ? `daily_${todayKey}` : `archive_${s.id}`;
        const prog = allProgress[key];
        const done = prog && prog.stages.every(st => st.solved);
        const btn = document.createElement('button');
        btn.className = 'w-full text-left px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/70 flex items-center justify-between gap-3 transition-colors';
        btn.innerHTML = `
          <div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-bold text-slate-500">#${idx + 1}</span>
              <span class="text-sm font-semibold">${s.title || `Set #${idx + 1}`}</span>
              ${idx === todaySetIndex ? '<span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-[#2E6B56] dark:bg-emerald-950 dark:text-emerald-300">Today</span>' : ''}
            </div>
            <p class="text-xs text-slate-500 mt-0.5">3 problems &bull; 15 pts max</p>
          </div>
          <span>${done ? '🏔️' : '→'}</span>
        `;
        btn.addEventListener('click', () => {
          activeSetIndex = idx;
          isArchiveMode = (idx !== todaySetIndex);
          activeStageIndex = 0;
          showSummaryOverride = false;
          document.getElementById('archiveModal').classList.add('hidden');
          renderApp();
        });
        list.appendChild(btn);
      });
      document.getElementById('archiveModal').classList.remove('hidden');
    });
    document.getElementById('closeArchiveBtn').addEventListener('click', () => {
      document.getElementById('archiveModal').classList.add('hidden');
    });
    document.getElementById('returnTodayBtn').addEventListener('click', () => {
      activeSetIndex = todaySetIndex;
      isArchiveMode = false;
      activeStageIndex = 0;
      showSummaryOverride = false;
      renderApp();
    });
    document.getElementById('brandBtn').addEventListener('click', () => {
      activeSetIndex = todaySetIndex;
      isArchiveMode = false;
      activeStageIndex = 0;
      showSummaryOverride = false;
      renderApp();
    });

    // =========================================================================
    // 6. INSTRUCTOR QUESTION MANAGER
    // =========================================================================
    function renderSetsManagerList() {
      const container = document.getElementById('setsListContainer');
      container.innerHTML = '';
      dailySets.forEach((s, idx) => {
        const card = document.createElement('div');
        card.className = 'p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 flex items-center justify-between gap-3';
        card.innerHTML = `
          <div>
            <div class="font-semibold text-sm">${s.title || `Daily Set #${idx + 1}`}</div>
            <div class="text-xs text-slate-500 font-mono mt-0.5">3 problems &bull; ID: ${s.id}</div>
          </div>
          <div class="flex items-center gap-1.5">
            <button data-edit="${idx}" class="px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">Edit</button>
            <button data-del="${idx}" class="px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30">Delete</button>
          </div>
        `;
        card.querySelector(`[data-edit="${idx}"]`).addEventListener('click', () => openSetForm(idx));
        card.querySelector(`[data-del="${idx}"]`).addEventListener('click', () => {
          if (dailySets.length <= 1) {
            showToast('At least 1 daily set is required.');
            return;
          }
          dailySets.splice(idx, 1);
          saveSets(dailySets);
          renderSetsManagerList();
          showToast('Set deleted.');
        });
        container.appendChild(card);
      });
    }

    function openSetForm(index = -1) {
      document.getElementById('editSetIndex').value = index;
      const form = document.getElementById('setEditorForm');
      form.classList.remove('hidden');
      document.getElementById('setEditorTitle').textContent = index >= 0 ? `Edit Set #${index + 1}` : 'New Daily 3-Problem Set';

      const setObj = index >= 0
        ? dailySets[index]
        : {
            id: `day_${Date.now()}`,
            title: `Day ${dailySets.length + 1}`,
            problems: [
              { stage: 'Warm-Up', prompt: '', answers: [''], hint: '', solution: '' },
              { stage: 'Ridge Walk', prompt: '', answers: [''], hint: '', solution: '' },
              { stage: 'Summit Push', prompt: '', answers: [''], hint: '', solution: '' },
            ],
          };

      document.getElementById('setTitleInput').value = setObj.title || '';
      const container = document.getElementById('setProblemsEditorContainer');
      container.innerHTML = '';

      setObj.problems.forEach((p, i) => {
        const block = document.createElement('div');
        block.className = 'p-4 rounded-xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5';
        block.innerHTML = `
          <div class="text-xs font-mono font-bold text-[#2E6B56] dark:text-emerald-400">Problem ${i + 1} (${p.stage || `Stage ${i + 1}`})</div>
          <textarea data-p-prompt="${i}" rows="2" placeholder="Prompt (supports $inline$ and $$display$$ LaTeX)" class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-xs sm:text-sm">${p.prompt || ''}</textarea>
          <div data-p-preview="${i}" class="p-2 rounded-lg bg-[#F7F8F6] dark:bg-slate-900 text-xs sm:text-sm text-center min-h-[32px]"></div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input data-p-answers="${i}" type="text" placeholder="Accepted answers (comma-separated)" value="${(p.answers || []).join(', ')}" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent font-mono text-xs" />
            <input data-p-hint="${i}" type="text" placeholder="Hint (unlocks after 2 wrong)" value="${p.hint || ''}" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-xs" />
          </div>
          <textarea data-p-sol="${i}" rows="2" placeholder="Worked solution (supports LaTeX)" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-xs">${p.solution || ''}</textarea>
        `;
        const promptInput = block.querySelector(`[data-p-prompt="${i}"]`);
        const previewEl = block.querySelector(`[data-p-preview="${i}"]`);
        const updatePreview = () => {
          previewEl.innerHTML = promptInput.value.replace(/\n/g, '<br/>');
          renderMathIn(previewEl);
        };
        promptInput.addEventListener('input', updatePreview);
        setTimeout(updatePreview, 30);
        container.appendChild(block);
      });
    }

    document.getElementById('openManageBtn').addEventListener('click', () => {
      document.getElementById('manageModal').classList.remove('hidden');
      renderSetsManagerList();
    });
    document.getElementById('closeManageBtn').addEventListener('click', () => {
      document.getElementById('manageModal').classList.add('hidden');
      activeSetIndex = Math.min(activeSetIndex, dailySets.length - 1);
      renderApp();
    });
    document.getElementById('addSetBtn').addEventListener('click', () => openSetForm(-1));
    document.getElementById('cancelSetEditBtn').addEventListener('click', () => {
      document.getElementById('setEditorForm').classList.add('hidden');
    });

    document.getElementById('setEditorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const idx = Number(document.getElementById('editSetIndex').value);
      const stages = ['Warm-Up', 'Ridge Walk', 'Summit Push'];
      const problems = [0, 1, 2].map(i => ({
        stage: stages[i],
        prompt: document.querySelector(`[data-p-prompt="${i}"]`).value.trim(),
        answers: document.querySelector(`[data-p-answers="${i}"]`).value.split(',').map(s => s.trim()).filter(Boolean),
        hint: document.querySelector(`[data-p-hint="${i}"]`).value.trim(),
        solution: document.querySelector(`[data-p-sol="${i}"]`).value.trim(),
      }));

      const obj = {
        id: idx >= 0 ? dailySets[idx].id : `day_${Date.now()}`,
        title: document.getElementById('setTitleInput').value.trim(),
        problems,
      };

      if (idx >= 0) {
        dailySets[idx] = obj;
        showToast('Daily set updated!');
      } else {
        dailySets.push(obj);
        showToast('Daily set added!');
      }
      saveSets(dailySets);
      document.getElementById('setEditorForm').classList.add('hidden');
      renderSetsManagerList();
    });

    // Export / Import / Reset JSON
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(dailySets, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'math-154-ascent-questions.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported JSON!');
    });

    document.getElementById('importJsonBtn').addEventListener('click', () => {
      document.getElementById('importFileInput').click();
    });
    document.getElementById('importFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (!Array.isArray(parsed) || !parsed.length) throw new Error();
          dailySets = parsed;
          saveSets(dailySets);
          renderSetsManagerList();
          showToast(`Imported ${dailySets.length} daily sets!`);
        } catch (err) {
          showToast('Invalid JSON file.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('resetDefaultsBtn').addEventListener('click', () => {
      dailySets = JSON.parse(JSON.stringify(DEFAULT_SETS));
      saveSets(dailySets);
      renderSetsManagerList();
      showToast('Reset to default 5-day bank.');
    });

    // =========================================================================
    // 7. INITIALIZE
    // =========================================================================
    window.addEventListener('DOMContentLoaded', () => {
      const init = () => renderApp();
      if (typeof renderMathInElement === 'function') {
        init();
      } else {
        setTimeout(init, 180);
      }
    });
  </script>
</body>
</html>
