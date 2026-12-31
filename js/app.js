// TOEIC Reading Part 5 Application Logic

document.addEventListener('DOMContentLoaded', () => {
    // Web Audio API Sound Synthesizer
    let audioCtx = null;

    function playSound(type) {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }
            const now = audioCtx.currentTime;
            
            if (type === 'correct') {
                // Ascending chime (G5 -> C6)
                const osc1 = audioCtx.createOscillator();
                const gain1 = audioCtx.createGain();
                osc1.type = 'sine';
                osc1.frequency.setValueAtTime(783.99, now); // G5
                gain1.gain.setValueAtTime(0.12, now);
                gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
                osc1.connect(gain1);
                gain1.connect(audioCtx.destination);
                osc1.start(now);
                osc1.stop(now + 0.12);
                
                const osc2 = audioCtx.createOscillator();
                const gain2 = audioCtx.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(1046.50, now + 0.08); // C6
                gain2.gain.setValueAtTime(0.12, now + 0.08);
                gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                osc2.connect(gain2);
                gain2.connect(audioCtx.destination);
                osc2.start(now + 0.08);
                osc2.stop(now + 0.3);
                
            } else if (type === 'incorrect') {
                // Low buzz descending (130Hz -> 90Hz)
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                const filter = audioCtx.createBiquadFilter();
                
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(130, now);
                osc.frequency.linearRampToValueAtTime(90, now + 0.22);
                
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.22);
                
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(300, now);
                
                osc.connect(filter);
                filter.connect(gain);
                gain.connect(audioCtx.destination);
                
                osc.start(now);
                osc.stop(now + 0.22);
            }
        } catch (e) {
            console.error("Audio failed to play:", e);
        }
    }
    // Define global Mini-Quiz validation helper
    window.checkMiniQuiz = function(button, selected, correct, explanation) {
        const parent = button.parentElement;
        const buttons = parent.querySelectorAll('.mini-quiz-opt');
        const feedbackBox = parent.nextElementSibling;
        
        buttons.forEach(btn => btn.disabled = true);
        
        if (selected === correct) {
            button.style.borderColor = 'var(--color-success)';
            button.style.background = 'rgba(16, 185, 129, 0.1)';
            button.style.color = 'var(--color-success)';
            
            feedbackBox.style.display = 'block';
            feedbackBox.style.color = 'var(--color-success)';
            feedbackBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> <strong>Chính xác!</strong> ${explanation}`;
            
            playSound('correct');
            if (typeof spawnConfetti === 'function') {
                spawnConfetti(25);
            }
        } else {
            button.style.borderColor = 'var(--color-error)';
            button.style.background = 'rgba(239, 68, 68, 0.1)';
            button.style.color = 'var(--color-error)';
            button.classList.add('shake');
            setTimeout(() => button.classList.remove('shake'), 400);
            
            buttons.forEach(btn => {
                if (btn.textContent.trim() === correct) {
                    btn.style.borderColor = 'var(--color-success)';
                    btn.style.color = 'var(--color-success)';
                }
            });
            
            playSound('incorrect');
            feedbackBox.style.display = 'block';
            feedbackBox.style.color = 'var(--color-error)';
            feedbackBox.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> <strong>Chưa chính xác!</strong> ${explanation}`;
        }
    }

    // Oxford-style Pronunciation Engine (Pre-generated Neural MP3 + Natural SpeechSynthesis fallback)
    let activeAudioEl = null;
    let activeSpeakTarget = null;
    const audioCache = {};

    function slugifySpeakTerm(text) {
        return String(text || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_|_$/g, '');
    }

    function stopPronunciation() {
        if (activeAudioEl) {
            try {
                activeAudioEl.pause();
                activeAudioEl.currentTime = 0;
            } catch (_) {}
            activeAudioEl = null;
        }
        if (window.speechSynthesis) {
            try { window.speechSynthesis.cancel(); } catch (_) {}
        }
        if (activeSpeakTarget) {
            activeSpeakTarget.classList.remove('is-speaking');
            activeSpeakTarget = null;
        }
    }

    function speakWithSynthesis(text, targetEl) {
        if (!window.speechSynthesis) {
            if (targetEl) targetEl.classList.remove('is-speaking');
            return;
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = 0.92;
        const voices = window.speechSynthesis.getVoices() || [];
        const preferred = voices.find(v => /Jenny|Aria|Samantha|Ava|Google US English/i.test(v.name) && /^en/i.test(v.lang))
            || voices.find(v => /^en[-_]US/i.test(v.lang))
            || voices.find(v => /^en/i.test(v.lang));
        if (preferred) utter.voice = preferred;
        utter.onend = () => {
            if (activeSpeakTarget === targetEl) {
                targetEl.classList.remove('is-speaking');
                activeSpeakTarget = null;
            }
        };
        utter.onerror = utter.onend;
        window.speechSynthesis.speak(utter);
    }

    function playPronunciation(text, targetEl) {
        const cleanText = String(text || '').trim();
        if (!cleanText) return;
        stopPronunciation();

        if (targetEl) {
            targetEl.classList.add('is-speaking');
            activeSpeakTarget = targetEl;
        }

        const slug = slugifySpeakTerm(cleanText);
        if (!slug) {
            speakWithSynthesis(cleanText, targetEl);
            return;
        }

        const src = `audio/part6/${slug}.mp3`;
        let audio = audioCache[slug];
        if (!audio) {
            audio = new Audio(src);
            audio.preload = 'none';
            audioCache[slug] = audio;
        }
        activeAudioEl = audio;

        const clearState = () => {
            if (activeSpeakTarget === targetEl) {
                targetEl.classList.remove('is-speaking');
                activeSpeakTarget = null;
            }
            if (activeAudioEl === audio) activeAudioEl = null;
        };

        audio.onended = clearState;
        audio.onerror = () => {
            delete audioCache[slug];
            if (activeAudioEl === audio) activeAudioEl = null;
            speakWithSynthesis(cleanText, targetEl);
        };
        audio.currentTime = 0;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
                delete audioCache[slug];
                if (activeAudioEl === audio) activeAudioEl = null;
                speakWithSynthesis(cleanText, targetEl);
            });
        }
    }

    // Global Event Delegation for Pronunciation, Mini-Challenge Quizzes & Part 6 Doc-Type Tabs
    document.addEventListener('click', (e) => {
        const speakEl = e.target.closest('.p6-speak');
        if (speakEl) {
            const term = speakEl.getAttribute('data-speak') || speakEl.textContent.trim();
            playPronunciation(term, speakEl);
            return;
        }
        const docTab = e.target.closest('.p6-doctype-tab');
        if (docTab) {
            const box = docTab.closest('.slide-callout');
            if (!box) return;
            const key = docTab.getAttribute('data-doc-tab');
            box.querySelectorAll('.p6-doctype-tab').forEach(t => t.classList.toggle('active', t === docTab));
            box.querySelectorAll('.p6-doctype-pane').forEach(p => p.classList.toggle('active', p.getAttribute('data-doc-pane') === key));
            return;
        }
        const btn = e.target.closest('.mini-quiz-opt');
        if (btn) {
            const opt = btn.getAttribute('data-opt');
            const correct = btn.getAttribute('data-correct');
            const explanation = btn.getAttribute('data-explanation');
            if (opt && correct && explanation) {
                e.preventDefault();
                window.checkMiniQuiz(btn, opt, correct, explanation);
            }
        }
    });;

    // --- Unified 3-Part Reading Progress Manager (Part 05, Part 06, Part 07) ---
    const ReadingProgressManager = {
        STORAGE_KEY: 'toeic_reading_progress_v1',
        data: {
            system: 'TOEIC_READING_MASTERCLASS',
            version: '2026.1',
            studentName: '',
            studentClass: '',
            lastSaved: '',
            lastSavedFormatted: 'Chưa có',
            part5: {},
            part6: {},
            part7: {}
        },

        formatDate(date) {
            const d = date instanceof Date ? date : new Date(date);
            const p = (n) => String(n).padStart(2, '0');
            return `${p(d.getHours())}:${p(d.getMinutes())} - ${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`;
        },

        load() {
            try {
                const raw = localStorage.getItem(this.STORAGE_KEY);
                if (!raw) return;
                const parsed = JSON.parse(raw);
                if (!parsed || typeof parsed !== 'object') return;
                this.data = {
                    system: 'TOEIC_READING_MASTERCLASS',
                    version: parsed.version || '2026.1',
                    studentName: parsed.studentName || '',
                    studentClass: parsed.studentClass || '',
                    lastSaved: parsed.lastSaved || '',
                    lastSavedFormatted: parsed.lastSavedFormatted || 'Chưa có',
                    part5: parsed.part5 && typeof parsed.part5 === 'object' ? parsed.part5 : {},
                    part6: parsed.part6 && typeof parsed.part6 === 'object' ? parsed.part6 : {},
                    part7: parsed.part7 && typeof parsed.part7 === 'object' ? parsed.part7 : {}
                };
            } catch (e) {
                console.warn('ReadingProgressManager load error:', e);
            }
        },

        save() {
            try {
                const now = new Date();
                this.data.lastSaved = now.toISOString();
                this.data.lastSavedFormatted = this.formatDate(now);
                this.data.studentName = localStorage.getItem('studentName') || this.data.studentName || '';
                this.data.studentClass = localStorage.getItem('studentClass') || this.data.studentClass || '';
                localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
                this.updateUI();
            } catch (e) {
                console.warn('ReadingProgressManager save error:', e);
            }
        },

        getEntry(partKey, itemKey) {
            const bucket = this.data[partKey];
            return bucket && bucket[itemKey] ? bucket[itemKey] : null;
        },

        setEntry(partKey, itemKey, entry) {
            if (!this.data[partKey]) this.data[partKey] = {};
            this.data[partKey][itemKey] = Object.assign({}, entry, { updatedAt: Date.now() });
            this.save();
        },

        getStats() {
            const countBucket = (bucket) => Object.values(bucket || {}).filter(e => e && e.answers && Object.keys(e.answers).length > 0);
            const p5 = countBucket(this.data.part5);
            const p6 = countBucket(this.data.part6);
            const p7 = countBucket(this.data.part7);
            const all = [...p5, ...p6, ...p7];
            const totalAnswered = all.reduce((sum, e) => sum + Object.keys(e.answers || {}).length, 0);
            return { p5Count: p5.length, p6Count: p6.length, p7Count: p7.length, totalItems: all.length, totalAnswered };
        },

        updateUI() {
            const stats = this.getStats();
            const badge = document.getElementById('sidebarProgressCount');
            if (badge) badge.textContent = `${stats.totalItems} bài`;

            const mName = document.getElementById('progressModalStudentName');
            if (mName) mName.textContent = localStorage.getItem('studentName') || this.data.studentName || 'Học viên';
            const mSaved = document.getElementById('progressModalLastSaved');
            if (mSaved) mSaved.textContent = this.data.lastSavedFormatted || 'Chưa có';

            const el5 = document.getElementById('statPart5Count');
            const el6 = document.getElementById('statPart6Count');
            const el7 = document.getElementById('statPart7Count');
            const elA = document.getElementById('statTotalAnswered');
            if (el5) el5.textContent = stats.p5Count;
            if (el6) el6.textContent = stats.p6Count;
            if (el7) el7.textContent = stats.p7Count;
            if (elA) elA.textContent = stats.totalAnswered;

            const sumCount = document.getElementById('readingSavedSummaryCount');
            if (sumCount) sumCount.textContent = `${stats.totalItems} bài đã lưu`;

            const listEl = document.getElementById('recentReadingProgressList');
            if (!listEl) return;

            const rows = [];
            [['PART 05', this.data.part5], ['PART 06', this.data.part6], ['PART 07', this.data.part7]].forEach(([label, bucket]) => {
                Object.values(bucket || {}).forEach(item => {
                    const ansCount = item && item.answers ? Object.keys(item.answers).length : 0;
                    if (!ansCount) return;
                    rows.push({
                        part: label,
                        title: item.title || 'Bài luyện tập',
                        score: item.score || 0,
                        total: item.total || ansCount,
                        answered: ansCount,
                        completed: !!item.completed,
                        updatedAt: item.updatedAt || 0
                    });
                });
            });
            rows.sort((a, b) => b.updatedAt - a.updatedAt);

            if (!rows.length) {
                listEl.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:14px 0;font-size:0.86rem;">Chưa có bài làm nào được lưu. Tiến độ Part 05, 06 &amp; 07 sẽ tự động lưu ngay khi bạn chọn đáp án!</div>`;
                return;
            }
            listEl.innerHTML = rows.slice(0, 15).map(r => `
                <div class="progress-list-row">
                    <div style="overflow:hidden;">
                        <span style="font-size:0.7rem;font-weight:800;color:var(--color-cyan);display:block;">${r.part}</span>
                        <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.title}</div>
                    </div>
                    <span style="flex-shrink:0;padding:2px 9px;border-radius:999px;font-weight:700;font-size:0.78rem;background:${r.completed ? 'rgba(16,185,129,0.16)' : 'rgba(245,158,11,0.16)'};color:${r.completed ? '#10b981' : '#f59e0b'};">
                        ${r.completed ? `✓ ${r.score}/${r.total}` : `${r.answered}/${r.total} câu`}
                    </span>
                </div>
            `).join('');
        },

        resetAll() {
            this.data.part5 = {};
            this.data.part6 = {};
            this.data.part7 = {};
            this.save();
        }
    };
    ReadingProgressManager.load();
    window.ReadingProgressManager = ReadingProgressManager;

    function getCurrentQuizMeta() {
        if (activePart6Topic !== null && typeof toeicPart6Data !== 'undefined') {
            const topic = toeicPart6Data.topics[activePart6Topic];
            return { part: 'part6', key: `topic_${topic ? topic.id : activePart6Topic + 1}_${quizMode}`, title: `Part 06 • ${topic ? topic.title : 'Chuyên đề'}` };
        }
        if (quizMode === 'test' && currentTestIndex !== null) {
            const test = toeicTestsData[currentTestIndex];
            return { part: 'part5', key: `test_${currentTestIndex + 1}`, title: test ? test.title : `Test ${currentTestIndex + 1}` };
        }
        if (currentChapter !== null) {
            const ch = toeicReadingData[currentChapter];
            const suffix = quizMode === 'homework' ? 'BTVN' : 'Luyện tập';
            return { part: 'part5', key: `ch_${currentChapter + 1}_${quizMode}`, title: `${ch ? ch.title : 'Chủ điểm'} (${suffix})` };
        }
        return null;
    }

    // State Variables
    let currentChapter = null; // null represents Home view, 0-12 represents Part 5 chapters
    let activePart6Topic = null; // 0-7 represents Part 6 knowledge topics
    let currentTestIndex = null;
    let currentSlideIndex = 0;
    let currentQuestionIndex = 0;
    let quizScore = 0;
    let quizActive = false;
    let selectedOption = null;
    let quizMode = 'practice'; // 'practice' or 'homework'
    let quizAnswers = {};

    // Confetti Canvas Particle System
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class ConfettiParticle {
        constructor(x, y, isGoldOnly = false) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 8 + 4;
            this.speedX = Math.random() * 10 - 5;
            this.speedY = Math.random() * -12 - 4;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 4 - 2;
            this.gravity = 0.25;
            
            if (isGoldOnly) {
                const goldTones = ['#ffd700', '#f59e0b', '#fbbf24', '#fef08a'];
                this.color = goldTones[Math.floor(Math.random() * goldTones.length)];
            } else {
                const colors = ['#00f2fe', '#a855f7', '#ec4899', '#3b82f6', '#10b981'];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.speedY += this.gravity;
            this.rotation += this.rotationSpeed;
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function spawnConfetti(count = 50, isGoldOnly = false) {
        for (let i = 0; i < count; i++) {
            particles.push(new ConfettiParticle(
                canvas.width * (0.25 + Math.random() * 0.5),
                canvas.height * 0.85,
                isGoldOnly
            ));
        }
        
        if (!animationFrameId) {
            animateConfetti();
        }
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.update();
            p.draw();
            
            // Remove offscreen
            if (p.y > canvas.height || p.x < 0 || p.x > canvas.width) {
                particles.splice(i, 1);
            }
        }
        
        if (particles.length > 0) {
            animationFrameId = requestAnimationFrame(animateConfetti);
        } else {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    }

    // DOM Elements
    const sidebar = document.getElementById('sidebar');
    const toggleSidebarBtn = document.getElementById('toggleSidebarBtn');
    const toggleIcon = document.getElementById('toggleIcon');
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    
    const navHomeBtn = document.getElementById('navHomeBtn');
    const welcomeView = document.getElementById('homeView');
    const partInfoView = document.getElementById('partInfoView');
    const partInfoContent = document.getElementById('partInfoContent');
    const chapterView = document.getElementById('chapterView');
    const submenuItems = document.querySelectorAll('.submenu-item');
    
    const startStudyingBtn = document.getElementById('startStudyingBtn');
    
    // Tab Elements
    const tabLessonBtn = document.getElementById('tabLessonBtn');
    const tabPracticeBtn = document.getElementById('tabPracticeBtn');
    const tabHomeworkBtn = document.getElementById('tabHomeworkBtn');
    const lessonContent = document.getElementById('lessonContent');
    const practiceContent = document.getElementById('practiceContent');
    
    // Slide Player Elements
    const slideCanvas = document.getElementById('slideCanvas');
    const slideContentArea = document.getElementById('slideContentArea');
    const prevSlideBtn = document.getElementById('prevSlideBtn');
    const nextSlideBtn = document.getElementById('nextSlideBtn');
    const slideProgressBarFill = document.getElementById('slideProgressBarFill');
    const slideProgressText = document.getElementById('slideProgressText');
    
    // Quiz Elements
    const quizActiveArea = document.getElementById('quizActiveArea');
    const quizSummaryArea = document.getElementById('quizSummaryArea');
    const questionText = document.getElementById('questionText');
    const optionsList = document.getElementById('optionsList');
    const explanationPanel = document.getElementById('explanationPanel');
    const explanationText = document.getElementById('explanationText');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    const quizProgressText = document.getElementById('quizProgressText');
    const quizScoreText = document.getElementById('quizScoreText');
    
    const summaryScore = document.getElementById('summaryScore');
    const summaryTotal = document.getElementById('summaryTotal');
    const summaryComment = document.getElementById('summaryComment');
    const retryQuizBtn = document.getElementById('retryQuizBtn');
    const backToLessonBtn = document.getElementById('backToLessonBtn');
    
    const chapterSub = document.getElementById('chapterSub');
    const chapterTitle = document.getElementById('chapterTitle');

    // Theme Toggle Hook & Logic
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const themeText = document.getElementById('themeText');

    // Quiz Placeholder Elements
    const quizPlaceholderArea = document.getElementById('quizPlaceholderArea');
    const backToLessonFromPlaceholderBtn = document.getElementById('backToLessonFromPlaceholderBtn');

    // Initialize Theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-lightbulb';
        themeText.textContent = 'TẮT ĐÈN';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
        themeText.textContent = 'BẬT ĐÈN';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        if (isLight) {
            localStorage.setItem('theme', 'light');
            themeIcon.className = 'fa-solid fa-lightbulb';
            themeText.textContent = 'TẮT ĐÈN';
        } else {
            localStorage.setItem('theme', 'dark');
            themeIcon.className = 'fa-solid fa-moon';
            themeText.textContent = 'BẬT ĐÈN';
        }
    });

    // --- 1. Sidebar Toggling Logic ---
    toggleSidebarBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        if (sidebar.classList.contains('collapsed')) {
            toggleIcon.className = 'fa-solid fa-angles-right';
        } else {
            toggleIcon.className = 'fa-solid fa-angles-left';
        }
    });

    menuToggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
    });

    // Close mobile sidebar when clicking outside on mobile view
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !menuToggleBtn.contains(e.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
            }
        }
    });

    // --- 2. Navigation Control ---
    function getActiveChapterObj() {
        if (activePart6Topic !== null && typeof toeicPart6Data !== 'undefined') {
            return toeicPart6Data.topics[activePart6Topic];
        }
        return toeicReadingData[currentChapter];
    }

    function showHomeView() {
        currentChapter = null;
        activePart6Topic = null;
        currentTestIndex = null;
        welcomeView.classList.add('active');
        partInfoView.classList.remove('active');
        chapterView.classList.remove('active');
        
        // Update sidebar active highlights
        navHomeBtn.classList.add('active');
        submenuItems.forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.test-item').forEach(item => item.classList.remove('active'));
        
        // Close sidebar if on mobile
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    const PART_SECTIONS = {
        'part5-overview': {
            sub: 'PART 05 • INCOMPLETE SENTENCES',
            title: 'TỔNG QUAN PART 05',
            html: `
                <div class="slide-callout">
                    <span class="slide-badge-cyan"><i class="fa-solid fa-circle-info"></i> Cấu trúc đề thi</span>
                    <div style="margin-top: 8px; font-size: 1.06rem; line-height: 1.8;">
                        <strong>Part 5 (Incomplete Sentences)</strong> gồm <strong>30 câu hỏi trắc nghiệm</strong> (câu 101 – 130). Mỗi câu là một câu đơn/ghép có 1 chỗ trống, yêu cầu chọn đáp án đúng nhất về <strong>Ngữ pháp (Từ loại, Thì, Liên từ, Giới từ...)</strong> hoặc <strong>Từ vựng ngữ cảnh</strong>.
                    </div>
                </div>
                <div class="welcome-stats" style="margin: 24px 0;">
                    <div class="stat-card"><div class="stat-value">30</div><div class="stat-label">Câu hỏi thi thật</div></div>
                    <div class="stat-card"><div class="stat-value">13</div><div class="stat-label">Chủ điểm trọng tâm</div></div>
                    <div class="stat-card"><div class="stat-value">14</div><div class="stat-label">Đề Ôn tập & ETS 2024</div></div>
                </div>
                <div class="slide-callout callout-gold">
                    <span class="slide-badge-purple"><i class="fa-solid fa-bolt"></i> Chiến thuật vàng</span>
                    <div style="margin-top: 8px; line-height: 1.8;">
                        • <strong>Bước 1:</strong> Nhìn nhanh 4 đáp án trước để phân loại câu hỏi <em>Từ loại / Ngữ pháp</em> hay <em>Từ vựng</em>.<br>
                        • <strong>Bước 2:</strong> Với câu Ngữ pháp, chỉ cần nhìn từ ngay trước và sau chỗ trống (tối ưu 15–20 giây/câu).<br>
                        • <strong>Bước 3:</strong> Dành tối đa <strong>10–12 phút</strong> cho toàn bộ Part 5 để giữ thời gian cho Part 6 & Part 7.
                    </div>
                </div>
                <div class="slide-callout" style="margin-top: 20px;">
                    <span class="slide-badge-cyan"><i class="fa-regular fa-image"></i> Đề thi thật minh họa — Part 5 (Câu 101–108)</span>
                    <figure class="p6-doctype-figure" style="max-width: 860px;">
                        <img src="images/overview/part5_sample.jpg" alt="Đề thi thật minh họa Part 5 (ETS 2024 - Test 01, câu 101–108)" class="p6-doctype-img" loading="lazy">
                        <figcaption>Mẫu đề thi thật Part 5: mỗi câu gồm 1 chỗ trống và 4 phương án A, B, C, D (trích ETS 2024 – Test 01, câu 101–108).</figcaption>
                    </figure>
                </div>
                <div style="margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap;">
                    <button class="btn btn-primary" onclick="document.querySelector('.submenu-item[data-id=&quot;1&quot;]').click()"><i class="fa-solid fa-book-open"></i> HỌC CHỦ ĐIỂM 01</button>
                    <button class="btn btn-secondary" onclick="document.querySelector('.test-item[data-test-id=&quot;1&quot;]').click()"><i class="fa-solid fa-pen-to-square"></i> LÀM BÀI ÔN TẬP 01</button>
                </div>`
        },
        'part6-overview': (typeof toeicPart6Data !== 'undefined' && toeicPart6Data.overview) ? toeicPart6Data.overview : {
            sub: 'PART 06 • TEXT COMPLETION',
            title: 'TỔNG QUAN PART 06',
            html: '<p>Đang tải nội dung tổng quan Part 06...</p>'
        },
        'part7-overview': {
            sub: 'PART 07 • READING COMPREHENSION',
            title: 'TỔNG QUAN PART 07',
            html: `
                <div class="slide-callout">
                    <span class="slide-badge-cyan"><i class="fa-solid fa-circle-info"></i> Cấu trúc đề thi</span>
                    <div style="margin-top: 8px; font-size: 1.06rem; line-height: 1.8;">
                        <strong>Part 7 (Reading Comprehension)</strong> là phần lớn nhất của bài thi Reading với <strong>54 câu hỏi</strong> (câu 147 – 200), gồm <strong>29 câu đoạn đơn (Single Passages)</strong> và <strong>25 câu đoạn kép & đoạn ba (Double / Triple Passages)</strong>.
                    </div>
                </div>
                <div class="welcome-stats" style="margin: 24px 0;">
                    <div class="stat-card"><div class="stat-value">54</div><div class="stat-label">Câu hỏi thi thật</div></div>
                    <div class="stat-card"><div class="stat-value">10 + 5</div><div class="stat-label">Đoạn đơn + Kép/Ba</div></div>
                    <div class="stat-card"><div class="stat-value">50–55'</div><div class="stat-label">Thời gian mục tiêu</div></div>
                </div>
                <div class="slide-callout callout-gold">
                    <span class="slide-badge-purple"><i class="fa-solid fa-bolt"></i> Các dạng câu hỏi trọng tâm</span>
                    <div style="margin-top: 8px; line-height: 1.8;">
                        • <strong>Main Idea / Purpose:</strong> Mục đích bài viết, đối tượng người đọc.<br>
                        • <strong>Detail & NOT / TRUE:</strong> Tìm thông tin chi tiết và kỹ năng loại trừ (Scanning & Paraphrasing).<br>
                        • <strong>Inference, Synonym & Sentence Insertion:</strong> Suy luận logic, từ đồng nghĩa và chèn câu vào đoạn.
                    </div>
                </div>
                <div class="slide-callout" style="margin-top: 20px;">
                    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
                        <span class="slide-badge-cyan" style="margin-bottom: 0;"><i class="fa-regular fa-image"></i> Đề thi thật minh họa — Part 7 (Đơn • Kép • Ba)</span>
                        <span style="font-size: var(--fs-badge); color: var(--text-muted); font-style: italic;"><i class="fa-solid fa-hand-pointer"></i> Bấm từng thẻ để xem mẫu</span>
                    </div>
                    <div class="pos-tag-group p6-doctype-tabs" style="margin-top: 12px;">
                        <button type="button" class="pos-tag p6-doctype-tab active" data-doc-tab="p7-single"><i class="fa-solid fa-file-lines"></i> 1. Đoạn đơn (147–148)</button>
                        <button type="button" class="pos-tag p6-doctype-tab" data-doc-tab="p7-double"><i class="fa-solid fa-copy"></i> 2. Đoạn kép (181–185)</button>
                        <button type="button" class="pos-tag p6-doctype-tab" data-doc-tab="p7-triple"><i class="fa-solid fa-layer-group"></i> 3. Đoạn ba (186–190)</button>
                    </div>
                    <div class="p6-doctype-preview">
                        <div class="p6-doctype-pane active" data-doc-pane="p7-single">
                            <figure class="p6-doctype-figure" style="max-width: 860px; margin-top: 0;">
                                <img src="images/overview/part7_single.jpg" alt="Đề thi thật minh họa Part 7 Đoạn đơn (ETS 2024 - Test 01, câu 147–148)" class="p6-doctype-img" loading="lazy">
                                <figcaption>Đoạn đơn (Single Passage): 10 đoạn, 2–4 câu/đoạn (trích ETS 2024 – Test 01, câu 147–148).</figcaption>
                            </figure>
                        </div>
                        <div class="p6-doctype-pane" data-doc-pane="p7-double">
                            <figure class="p6-doctype-figure" style="max-width: 100%; margin-top: 0;">
                                <img src="images/overview/part7_double.jpg" alt="Đề thi thật minh họa Part 7 Đoạn kép (ETS 2024 - Test 01, câu 181–185)" class="p6-doctype-img" loading="lazy">
                                <figcaption>Đoạn kép (Double Passage): 2 bộ, 5 câu/bộ — ghép 2 văn bản liên quan (trích ETS 2024 – Test 01, câu 181–185: E-mail + Vé phà).</figcaption>
                            </figure>
                        </div>
                        <div class="p6-doctype-pane" data-doc-pane="p7-triple">
                            <figure class="p6-doctype-figure" style="max-width: 100%; margin-top: 0;">
                                <img src="images/overview/part7_triple.jpg" alt="Đề thi thật minh họa Part 7 Đoạn ba (ETS 2024 - Test 01, câu 186–190)" class="p6-doctype-img" loading="lazy">
                                <figcaption>Đoạn ba (Triple Passage): 3 bộ, 5 câu/bộ — ghép 3 văn bản liên quan (trích ETS 2024 – Test 01, câu 186–190: Quảng cáo + Diễn đàn + Dàn ý web).</figcaption>
                            </figure>
                        </div>
                    </div>
                </div>`
        },
        'part7-knowledge': {
            sub: 'PART 07 • NỘI DUNG KIẾN THỨC',
            title: 'KIẾN THỨC & CHIẾN THUẬT PART 07',
            html: `
                <div class="quiz-summary-card" style="padding: 36px 20px;">
                    <div class="summary-icon" style="color: var(--color-cyan); filter: none; animation: none;"><i class="fa-solid fa-book-open-reader"></i></div>
                    <h3 class="welcome-title" style="font-size: 1.9rem; margin-bottom: 14px;">Đang cập nhật nội dung Part 07</h3>
                    <p class="summary-text" style="margin-bottom: 0;">Hệ thống kỹ năng đọc hiểu, paraphrasing và chiến thuật xử lý đoạn đơn – kép – ba Part 07 đang được Miss Nguyệt biên soạn.</p>
                </div>`
        },
        'part7-practice': {
            sub: 'PART 07 • LUYỆN TẬP',
            title: 'LUYỆN TẬP PART 07',
            html: `
                <div class="quiz-summary-card" style="padding: 36px 20px;">
                    <div class="summary-icon" style="color: var(--color-cyan); filter: none; animation: none;"><i class="fa-solid fa-pen-to-square"></i></div>
                    <h3 class="welcome-title" style="font-size: 1.9rem; margin-bottom: 14px;">Đang cập nhật bài tập Part 07</h3>
                    <p class="summary-text" style="margin-bottom: 0;">Bộ đề đọc hiểu Part 07 tương tác đang được Miss Nguyệt biên soạn và sẽ sớm cập nhật tại đây.</p>
                </div>`
        }
    };

    function showPartSectionView(sectionKey) {
        const info = PART_SECTIONS[sectionKey];
        if (!info) return;
        const partNum = sectionKey.startsWith('part6-') ? 6 : (sectionKey.startsWith('part7-') ? 7 : 5);
        if (requirePartUnlocked(partNum, () => showPartSectionView(sectionKey))) return;
        currentChapter = null;
        activePart6Topic = null;
        currentTestIndex = null;

        welcomeView.classList.remove('active');
        chapterView.classList.remove('active');
        partInfoView.classList.add('active');

        navHomeBtn.classList.remove('active');
        submenuItems.forEach(item => {
            item.classList.toggle('active', item.getAttribute('data-section') === sectionKey);
        });

        partInfoContent.innerHTML = `
            <div class="chapter-header">
                <div class="chapter-title-group">
                    <span class="chapter-subtitle">${info.sub}</span>
                    <h2 class="chapter-title">${info.title}</h2>
                </div>
            </div>
            <div class="slide-body">${info.html}</div>
        `;

        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    function showPart6TopicView(topicId) {
        if (requirePartUnlocked(6, () => showPart6TopicView(topicId))) return;
        if (typeof toeicPart6Data === 'undefined') return;
        const topicIdx = toeicPart6Data.topics.findIndex(t => t.id === topicId);
        if (topicIdx === -1) return;

        currentChapter = null;
        activePart6Topic = topicIdx;
        currentTestIndex = null;

        welcomeView.classList.remove('active');
        partInfoView.classList.remove('active');
        chapterView.classList.add('active');

        navHomeBtn.classList.remove('active');
        submenuItems.forEach(item => {
            item.classList.toggle('active', parseInt(item.getAttribute('data-p6-topic')) === topicId);
        });

        const topicData = toeicPart6Data.topics[topicIdx];
        chapterSub.textContent = `PART 06 • NỘI DUNG KIẾN THỨC - MODULE 0${topicId}`;
        chapterTitle.textContent = topicData.title;

        document.querySelector('.tab-switcher').style.display = 'flex';
        tabHomeworkBtn.style.display = 'none';
        switchTab('lesson');
        currentSlideIndex = 0;
        renderSlide();

        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    function showPart6TestView(testId) {
        if (requirePartUnlocked(6, () => showPart6TestView(testId))) return;
        if (typeof toeicPart6Data === 'undefined') return;
        const testData = toeicPart6Data.tests.find(t => t.id === testId);
        if (!testData) return;

        currentChapter = null;
        activePart6Topic = null;
        currentTestIndex = null;

        welcomeView.classList.remove('active');
        chapterView.classList.remove('active');
        partInfoView.classList.add('active');

        navHomeBtn.classList.remove('active');
        submenuItems.forEach(item => {
            item.classList.toggle('active', parseInt(item.getAttribute('data-p6-test')) === testId);
        });

        const p6Key = `test_${testId}`;
        const savedP6 = ReadingProgressManager.getEntry('part6', p6Key);
        const state = {
            passageIdx: savedP6 && typeof savedP6.passageIdx === 'number' ? Math.min(savedP6.passageIdx, testData.passages.length - 1) : 0,
            answers: savedP6 && savedP6.answers ? Object.assign({}, savedP6.answers) : {},
            reported: Boolean(savedP6 && savedP6.reported)
        };
        const totalQuestions = testData.passages.reduce((acc, p) => acc + p.questions.length, 0);

        function persistPart6State() {
            const scoreNow = Object.values(state.answers).filter(v => v.isCorrect).length;
            const doneNow = Object.keys(state.answers).length === totalQuestions;
            const prev = ReadingProgressManager.getEntry('part6', p6Key);
            ReadingProgressManager.setEntry('part6', p6Key, {
                title: testData.title,
                passageIdx: state.passageIdx,
                answers: Object.assign({}, state.answers),
                reported: state.reported,
                score: scoreNow,
                total: totalQuestions,
                completed: doneNow,
                bestScore: Math.max((prev && prev.bestScore) || 0, doneNow ? scoreNow : 0)
            });
        }

        function lookupPart6Word(raw) {
            const dict = window.toeicPart6Dict;
            if (!dict || !raw) return null;
            const w = raw.toLowerCase();
            if (dict[w]) return { key: w, entry: dict[w] };
            // Simple inflection fallback if exact form wasn't listed
            const tries = [];
            if (w.endsWith('ies') && w.length > 4) tries.push(w.slice(0, -3) + 'y');
            if (w.endsWith('es') && w.length > 3) tries.push(w.slice(0, -2), w.slice(0, -1));
            if (w.endsWith('s') && w.length > 3) tries.push(w.slice(0, -1));
            if (w.endsWith('ied') && w.length > 4) tries.push(w.slice(0, -3) + 'y');
            if (w.endsWith('ed') && w.length > 4) tries.push(w.slice(0, -2), w.slice(0, -1));
            if (w.endsWith('ing') && w.length > 5) tries.push(w.slice(0, -3), w.slice(0, -3) + 'e');
            for (const cand of tries) {
                if (dict[cand]) return { key: cand, entry: dict[cand] };
            }
            return null;
        }

        function formatPosLabel(pos) {
            const map = {
                'n': 'Danh từ (n)',
                'v': 'Động từ (v)',
                'adj': 'Tính từ (adj)',
                'adv': 'Trạng từ (adv)',
                'prep': 'Giới từ (prep)',
                'conj': 'Liên từ (conj)',
                'pron': 'Đại từ (pron)',
                'det': 'Từ hạn định (det)',
                'modal': 'Động từ khiếm khuyết',
                'v-ing': 'Động từ (V-ing)',
                'v-ed': 'Động từ (V2/ed)',
                'v3/ed': 'Động từ (V3/ed)',
                'abbr': 'Viết tắt'
            };
            const parts = String(pos || '').split('/').map(s => s.trim().toLowerCase());
            if (parts.length === 1 && map[parts[0]]) return map[parts[0]];
            return parts.map(p => map[p] ? map[p].replace(/\s*\([^)]+\)/, '') : p).join(' / ') + ` (${pos})`;
        }

        function wrapHoverWords(containers) {
            if (!window.toeicPart6Dict) return;
            const wordRe = /[A-Za-z]+(?:-[A-Za-z]+)*/g;
            containers.forEach(root => {
                if (!root) return;
                const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
                    acceptNode(node) {
                        if (!node.nodeValue || !/[A-Za-z]{2}/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
                        if (node.parentElement && node.parentElement.closest('.p6-w, .p6-blank-num, .p6-blank-dashes, .p6-opt-letter, .p6-opt-vi')) return NodeFilter.FILTER_REJECT;
                        return NodeFilter.FILTER_ACCEPT;
                    }
                });
                const nodes = [];
                let cur;
                while ((cur = walker.nextNode())) nodes.push(cur);

                nodes.forEach(node => {
                    const txt = node.nodeValue;
                    wordRe.lastIndex = 0;
                    let m, lastIdx = 0, changed = false;
                    const frag = document.createDocumentFragment();
                    while ((m = wordRe.exec(txt)) !== null) {
                        const hit = m[0].length >= 2 ? lookupPart6Word(m[0]) : null;
                        if (!hit) continue;
                        changed = true;
                        if (m.index > lastIdx) frag.appendChild(document.createTextNode(txt.slice(lastIdx, m.index)));
                        const span = document.createElement('span');
                        span.className = 'p6-w';
                        span.setAttribute('data-w', hit.key);
                        span.textContent = m[0];
                        frag.appendChild(span);
                        lastIdx = m.index + m[0].length;
                    }
                    if (!changed) return;
                    if (lastIdx < txt.length) frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
                    node.parentNode.replaceChild(frag, node);
                });
            });
        }

        function ensurePart6TooltipBound() {
            let tip = document.getElementById('p6WordTooltip');
            if (!tip) {
                tip = document.createElement('div');
                tip.id = 'p6WordTooltip';
                tip.className = 'p6-word-tooltip';
                tip.setAttribute('aria-hidden', 'true');
                document.body.appendChild(tip);
            }
            if (partInfoContent.dataset.p6TipBound) return;
            partInfoContent.dataset.p6TipBound = '1';

            let activeTarget = null;
            function hideTip() {
                activeTarget = null;
                tip.classList.remove('visible');
            }

            partInfoContent.addEventListener('mouseover', (e) => {
                const el = e.target.closest('.p6-w');
                if (!el || !partInfoContent.contains(el)) return;
                if (el === activeTarget) return;
                const key = el.getAttribute('data-w');
                const entry = window.toeicPart6Dict && window.toeicPart6Dict[key];
                if (!entry) return;
                activeTarget = el;
                tip.innerHTML = `<div class="p6-wt-top"><span class="p6-wt-word">${el.textContent}</span><span class="p6-wt-pos">${formatPosLabel(entry[0])}</span></div><div class="p6-wt-meaning">${entry[1]}</div>`;
                tip.classList.add('visible');

                const rect = el.getBoundingClientRect();
                const tipRect = tip.getBoundingClientRect();
                let left = rect.left + (rect.width - tipRect.width) / 2;
                left = Math.max(12, Math.min(left, window.innerWidth - tipRect.width - 12));
                let top = rect.top - tipRect.height - 10;
                if (top < 12) top = rect.bottom + 10;
                tip.style.left = `${Math.round(left)}px`;
                tip.style.top = `${Math.round(top)}px`;
            });

            partInfoContent.addEventListener('mouseout', (e) => {
                if (!activeTarget) return;
                if (!e.relatedTarget || !activeTarget.contains(e.relatedTarget)) {
                    hideTip();
                }
            });

            window.addEventListener('scroll', hideTip, true);
        }

        function highlightPassageClues(containers, clues) {
            if (!clues || !clues.length) return 0;
            const clueToRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]").replace(/\s+/g, '\\s+');
            const sorted = [...clues].sort((a, b) => b.length - a.length);
            const pattern = new RegExp(`(?<![A-Za-z0-9])(${sorted.map(clueToRe).join('|')})(?![A-Za-z0-9])`, 'gi');
            let count = 0;

            containers.forEach(root => {
                if (!root) return;
                const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
                    acceptNode(node) {
                        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                        if (node.parentElement && node.parentElement.closest('.p6-blank, .p6-clue-hl')) return NodeFilter.FILTER_REJECT;
                        return NodeFilter.FILTER_ACCEPT;
                    }
                });
                const textNodes = [];
                let cur;
                while ((cur = walker.nextNode())) textNodes.push(cur);

                textNodes.forEach(node => {
                    const txt = node.nodeValue;
                    pattern.lastIndex = 0;
                    if (!pattern.test(txt)) return;
                    pattern.lastIndex = 0;
                    const frag = document.createDocumentFragment();
                    let lastIdx = 0;
                    let m;
                    while ((m = pattern.exec(txt)) !== null) {
                        if (m.index > lastIdx) {
                            frag.appendChild(document.createTextNode(txt.slice(lastIdx, m.index)));
                        }
                        const mark = document.createElement('mark');
                        mark.className = 'p6-clue-hl';
                        mark.textContent = m[0];
                        frag.appendChild(mark);
                        count++;
                        lastIdx = m.index + m[0].length;
                    }
                    if (lastIdx < txt.length) {
                        frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
                    }
                    node.parentNode.replaceChild(frag, node);
                });
            });
            return count;
        }

        function getPassageReviewLinks(p, answers) {
            const itemsMap = new Map();
            function add(key, kind, targetId, label, qNum, isWrong) {
                if (!itemsMap.has(key)) {
                    itemsMap.set(key, { key, kind, targetId, label, qNums: [], hasWrong: false });
                }
                const item = itemsMap.get(key);
                if (!item.qNums.includes(qNum)) item.qNums.push(qNum);
                if (isWrong) item.hasWrong = true;
            }

            p.questions.forEach(q => {
                const t = (q.type || '').toLowerCase();
                const isWrong = answers[q.num] && !answers[q.num].isCorrect;
                if (t.includes('điền câu')) {
                    add('p6-6', 'p6', 6, 'PART 06 – Module 06: Điền câu hoàn chỉnh', q.num, isWrong);
                } else if (t.includes('từ nối') || (t.includes('đại từ') && !t.includes('quan hệ'))) {
                    add('p6-5', 'p6', 5, 'PART 06 – Module 05: Từ nối & Đại từ thay thế', q.num, isWrong);
                } else if (t.includes('rút gọn')) {
                    add('p6-2', 'p6', 2, 'PART 06 – Module 02: Ngữ pháp đặc thù đoạn văn', q.num, isWrong);
                } else if (t.includes('từ vựng')) {
                    if (t.includes('collocation') || t.includes('cụm động từ')) {
                        add('p6-3', 'p6', 3, 'PART 06 – Module 03: Từ vựng & Cụm từ', q.num, isWrong);
                    } else {
                        add('p6-4', 'p6', 4, 'PART 06 – Module 04: Ngữ cảnh & Sắc thái', q.num, isWrong);
                    }
                } else if (t.includes('từ loại')) {
                    if (t.includes('danh từ')) {
                        add('p5-1', 'p5', 1, 'PART 05 – Chủ điểm 01: Danh từ', q.num, isWrong);
                        if (t.includes('ghép')) add('p6-3', 'p6', 3, 'PART 06 – Module 03: Từ vựng & Cụm từ', q.num, isWrong);
                    } else if (t.includes('tính từ') || t.includes('phân từ')) {
                        add('p5-3', 'p5', 3, 'PART 05 – Chủ điểm 03: Tính từ', q.num, isWrong);
                        if (t.includes('-ing') || t.includes('phân từ')) add('p6-3', 'p6', 3, 'PART 06 – Module 03: Từ vựng & Cụm từ', q.num, isWrong);
                    } else {
                        add('p5-1', 'p5', 1, 'PART 05 – Chủ điểm 01–04: Từ loại', q.num, isWrong);
                    }
                } else if (t.includes('chia thì') || t.includes('khiếm khuyết')) {
                    add('p6-2', 'p6', 2, 'PART 06 – Module 02: Ngữ pháp đặc thù đoạn văn', q.num, isWrong);
                    if (t.includes('bị động')) add('p5-5', 'p5', 5, 'PART 05 – Chủ điểm 05: Câu bị động', q.num, isWrong);
                    else if (t.includes('hòa hợp')) add('p5-7', 'p5', 7, 'PART 05 – Chủ điểm 07: Hòa hợp Chủ – Vị', q.num, isWrong);
                    else if (t.includes('chia thì')) add('p5-2', 'p5', 2, 'PART 05 – Chủ điểm 02: Động từ & Các thì', q.num, isWrong);
                } else if (t.includes('to-v') || t.includes('be able to') || t.includes('danh động từ')) {
                    add('p5-8', 'p5', 8, 'PART 05 – Chủ điểm 08: V-ing & To V', q.num, isWrong);
                } else if (t.includes('giới từ')) {
                    add('p5-10', 'p5', 10, 'PART 05 – Chủ điểm 10: Giới từ', q.num, isWrong);
                    if (t.includes('cụm giới từ')) add('p6-3', 'p6', 3, 'PART 06 – Module 03: Từ vựng & Cụm từ', q.num, isWrong);
                } else if (t.includes('đảo ngữ') || t.includes('điều kiện')) {
                    add('p6-2', 'p6', 2, 'PART 06 – Module 02: Ngữ pháp đặc thù đoạn văn', q.num, isWrong);
                    if (t.includes('liên từ')) add('p5-9', 'p5', 9, 'PART 05 – Chủ điểm 09: Liên từ', q.num, isWrong);
                } else if (t.includes('liên từ')) {
                    add('p5-9', 'p5', 9, 'PART 05 – Chủ điểm 09: Liên từ', q.num, isWrong);
                } else if (t.includes('quan hệ')) {
                    add('p5-6', 'p5', 6, 'PART 05 – Chủ điểm 06: Mệnh đề quan hệ', q.num, isWrong);
                } else if (t.includes('so sánh')) {
                    add('p5-12', 'p5', 12, 'PART 05 – Chủ điểm 12: So sánh', q.num, isWrong);
                }
            });

            // Put topics containing wrong answers first so learners know what to prioritize
            return [...itemsMap.values()].sort((a, b) => (b.hasWrong ? 1 : 0) - (a.hasWrong ? 1 : 0));
        }

        function renderPart6Passage(preserveScroll = false) {
            const prevQScroll = preserveScroll ? (partInfoContent.querySelector('.p6-questions-col')?.scrollTop || 0) : 0;
            const prevDocScroll = preserveScroll ? (partInfoContent.querySelector('.p6-doc-card')?.scrollTop || 0) : 0;
            const p = testData.passages[state.passageIdx];
            const answeredCount = Object.keys(state.answers).length;
            const correctCount = Object.values(state.answers).filter(v => v.isCorrect).length;
            const activeClueObj = (state.activeClueQ && state.answers[state.activeClueQ])
                ? p.questions.find(q => q.num === state.activeClueQ)
                : null;
            const hasAnyRevealed = p.questions.some(q => state.answers[q.num]);
            const allDoneInPassage = p.questions.every(q => state.answers[q.num]);

            const tabsHtml = testData.passages.map((ps, idx) => {
                const doneInP = ps.questions.filter(q => state.answers[q.num]).length;
                const badge = doneInP === ps.questions.length ? ' ✓' : '';
                return `<button type="button" class="p6-passage-tab ${idx === state.passageIdx ? 'active' : ''}" data-pidx="${idx}">Đoạn ${idx + 1} (${ps.questions[0].num}–${ps.questions[ps.questions.length - 1].num})${badge}</button>`;
            }).join('');

            const questionsHtml = p.questions.map(q => {
                const saved = state.answers[q.num];
                const isClueActive = activeClueObj && activeClueObj.num === q.num;
                const optsHtml = Object.entries(q.options).map(([letter, text]) => {
                    let cls = '';
                    if (saved) {
                        if (letter === q.answer) cls = 'correct';
                        else if (letter === saved.choice) cls = 'incorrect';
                    }
                    const viMeaning = (saved && q.optionMeanings && q.optionMeanings[letter])
                        ? `<span class="p6-opt-vi"><i class="fa-solid fa-turn-up fa-rotate-90"></i> ${q.optionMeanings[letter]}</span>`
                        : '';
                    return `
                        <button type="button" class="p6-opt-btn ${cls}" data-qnum="${q.num}" data-opt="${letter}" ${saved ? 'disabled' : ''}>
                            <span class="p6-opt-letter">${letter}</span>
                            <span class="p6-opt-body">
                                <span class="p6-opt-en">${text}</span>
                                ${viMeaning}
                            </span>
                        </button>`;
                }).join('');

                const clueBtnHtml = (saved && q.clues && q.clues.length)
                    ? `<button type="button" class="p6-clue-btn ${isClueActive ? 'active' : ''}" data-clue-q="${q.num}" title="Gạch chân manh mối câu này trong bài đọc"><i class="fa-solid fa-highlighter"></i> ${isClueActive ? 'Đang soi manh mối' : 'Soi manh mối'}</button>`
                    : '';

                return `
                    <div class="p6-q-card ${isClueActive ? 'clue-focused' : ''} ${saved ? 'is-answered' : ''}" id="p6-q-card-${q.num}">
                        <div class="p6-q-header">
                            <span class="p6-q-num">Câu ${q.num}</span>
                            <div class="p6-q-header-right">
                                ${clueBtnHtml}
                                ${saved ? `<span class="p6-q-type">${q.type}</span>` : ''}
                            </div>
                        </div>
                        <div class="p6-options-grid">${optsHtml}</div>
                        <div class="p6-q-explain ${saved ? 'visible' : ''}">${q.explanation}</div>
                    </div>`;
            }).join('');

            const clueBannerHtml = activeClueObj
                ? `<div class="p6-clue-banner"><span><i class="fa-solid fa-highlighter"></i> Đang gạch chân &amp; tô sáng manh mối cho <strong>Câu ${activeClueObj.num}</strong></span><button type="button" class="p6-clue-clear-btn" id="p6ClearClueBtn">Ẩn đánh dấu</button></div>`
                : '';

            const vocabBoxHtml = (allDoneInPassage && p.vocab && p.vocab.length)
                ? `<details class="p6-vocab-box" open>
                        <summary><i class="fa-solid fa-bookmark"></i> Từ vựng hữu ích trong đoạn văn (${p.vocab.length} mục)</summary>
                        <div class="p6-passage-vocab-list">
                            ${p.vocab.map(v => `
                                <div class="p6-pv-row">
                                    <span class="p6-pv-word">
                                        <span class="p6-speak" data-speak="${v.w}" role="button" tabindex="0" title="Nghe phát âm chuẩn">${v.w}<i class="fa-solid fa-volume-high p6-speak-ico"></i></span>
                                        <span class="p6-pv-pos">${v.pos}</span>
                                    </span>
                                    <span class="p6-pv-meaning">${v.m}</span>
                                </div>`).join('')}
                        </div>
                    </details>`
                : '';

            const reviewLinks = allDoneInPassage ? getPassageReviewLinks(p, state.answers) : [];
            const reviewBoxHtml = (allDoneInPassage && reviewLinks.length)
                ? `<div class="p6-review-box">
                        <div class="p6-review-title"><i class="fa-solid fa-rotate-left"></i> Lưu ý ôn lại chủ điểm kiến thức từ đoạn này <span class="p6-review-sub">(Bấm vào thẻ để mở bài ôn)</span></div>
                        <div class="p6-review-pills">
                            ${reviewLinks.map(item => `
                                <button type="button" class="p6-review-pill ${item.hasWrong ? 'needs-review' : ''}" data-review-kind="${item.kind}" data-review-id="${item.targetId}" title="Mở bài học để ôn lại">
                                    ${item.hasWrong ? '<i class="fa-solid fa-triangle-exclamation"></i>' : '<i class="fa-solid fa-book-open"></i>'}
                                    <span>${item.label}</span>
                                    <span class="p6-review-qtag">Câu ${item.qNums.join(', ')}</span>
                                </button>`).join('')}
                        </div>
                    </div>`
                : '';

            partInfoContent.innerHTML = `
                <div class="chapter-header">
                    <div class="chapter-title-group">
                        <span class="chapter-subtitle">PART 06 • LUYỆN TẬP CHUẨN ETS</span>
                        <h2 class="chapter-title">${testData.title}</h2>
                    </div>
                    <div class="quiz-score-badge">Đúng: <strong>${correctCount}</strong> / ${answeredCount} (Tổng ${totalQuestions} câu)</div>
                </div>

                <div class="p6-passage-tabs">
                    <div class="p6-tab-list">${tabsHtml}</div>
                    <button type="button" class="btn btn-secondary" id="p6ResetBtn" style="padding: 8px 16px; font-size: 0.86rem;"><i class="fa-solid fa-rotate-right"></i> Làm lại đề</button>
                </div>

                <div class="p6-split-grid">
                    <div class="p6-doc-card">
                        <div class="p6-doc-meta">
                            <span class="slide-badge-cyan" style="margin-bottom: 0;"><i class="fa-solid fa-file-lines"></i> ${p.docType}</span>
                            <span style="font-size: 0.88rem; font-weight: 700; color: var(--text-muted);">${p.range}</span>
                        </div>
                        ${clueBannerHtml}
                        ${hasAnyRevealed ? '<div class="p6-dict-hint"><i class="fa-solid fa-book-open-reader"></i> Rê chuột vào bất kỳ từ tiếng Anh nào để xem từ loại &amp; nghĩa</div>' : ''}
                        <div class="p6-doc-header" id="p6DocHeader">${p.header}</div>
                        <div class="p6-doc-body" id="p6DocBody">${p.bodyHtml}</div>
                        <details class="p6-translation-box">
                            <summary><i class="fa-solid fa-language"></i> Xem dịch nghĩa toàn đoạn văn</summary>
                            <div class="p6-translation-text">${p.translation}</div>
                        </details>
                        ${vocabBoxHtml}
                        ${reviewBoxHtml}
                    </div>

                    <div class="p6-questions-col">${questionsHtml}</div>
                </div>

                <div class="p6-nav-footer">
                    <button type="button" class="btn btn-secondary" id="p6PrevPassage" ${state.passageIdx === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
                        <i class="fa-solid fa-arrow-left"></i> Đoạn trước
                    </button>
                    <span style="font-weight: 700; color: var(--text-secondary);">Đoạn ${state.passageIdx + 1} / ${testData.passages.length}</span>
                    <button type="button" class="btn btn-primary" id="p6NextPassage" ${state.passageIdx === testData.passages.length - 1 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}>
                        Đoạn tiếp theo <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            `;

            // Update blank badges inside passage text (number + blank line, or filled answer)
            p.questions.forEach(q => {
                const blankEl = partInfoContent.querySelector(`.p6-blank[data-q="${q.num}"]`);
                if (!blankEl) return;
                const saved = state.answers[q.num];
                if (saved) {
                    const correctText = q.options[q.answer];
                    const nextNode = blankEl.nextSibling;
                    const hasFollowingPunct = nextNode && nextNode.nodeType === 3 && /^\s*[.!?]/.test(nextNode.nodeValue);
                    const fillText = hasFollowingPunct ? correctText.replace(/[.!?]+$/, '') : correctText;
                    blankEl.innerHTML = `<span class="p6-blank-num">${q.num}</span><span class="p6-blank-fill">${fillText}</span>`;
                    blankEl.classList.add(saved.isCorrect ? 'p6-blank-correct' : 'p6-blank-wrong');
                    if (fillText.length > 28) blankEl.classList.add('p6-blank-long');
                } else {
                    blankEl.innerHTML = `<span class="p6-blank-num">${q.num}</span><span class="p6-blank-dashes">_ _ _ _</span>`;
                }
                blankEl.addEventListener('click', () => {
                    if (state.answers[q.num]) {
                        state.activeClueQ = q.num;
                        renderPart6Passage(true);
                    }
                    const targetCard = document.getElementById(`p6-q-card-${q.num}`);
                    const qCol = partInfoContent.querySelector('.p6-questions-col');
                    if (targetCard && qCol) {
                        const top = targetCard.getBoundingClientRect().top - qCol.getBoundingClientRect().top + qCol.scrollTop - 8;
                        qCol.scrollTo({ top, behavior: 'smooth' });
                    }
                });
            });

            // Highlight & underline clues for the active answered question
            if (activeClueObj && activeClueObj.clues && activeClueObj.clues.length) {
                const docHeaderEl = document.getElementById('p6DocHeader');
                const docBodyEl = document.getElementById('p6DocBody');
                highlightPassageClues([docHeaderEl, docBodyEl], activeClueObj.clues);
            }

            // Enable hover word dictionary ONLY after at least 1 answer in this passage is revealed
            if (hasAnyRevealed) {
                const hoverRoots = [
                    document.getElementById('p6DocHeader'),
                    document.getElementById('p6DocBody'),
                    ...partInfoContent.querySelectorAll('.p6-q-card.is-answered .p6-options-grid')
                ];
                wrapHoverWords(hoverRoots);
                ensurePart6TooltipBound();
            }

            if (preserveScroll) {
                const newQCol = partInfoContent.querySelector('.p6-questions-col');
                const newDocCard = partInfoContent.querySelector('.p6-doc-card');
                if (newQCol) newQCol.scrollTop = prevQScroll;
                if (newDocCard) newDocCard.scrollTop = prevDocScroll;
            }

            // Smoothly scroll first clue into view inside passage card if out of sight
            if (activeClueObj) {
                const firstClue = partInfoContent.querySelector('.p6-doc-card .p6-clue-hl');
                const docCard = partInfoContent.querySelector('.p6-doc-card');
                if (firstClue && docCard) {
                    const cRect = docCard.getBoundingClientRect();
                    const mRect = firstClue.getBoundingClientRect();
                    if (mRect.top < cRect.top + 40 || mRect.bottom > cRect.bottom - 20) {
                        const targetTop = mRect.top - cRect.top + docCard.scrollTop - 72;
                        docCard.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
                    }
                }
            }

            // Clue toggle buttons on answered questions
            partInfoContent.querySelectorAll('.p6-clue-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const qNum = parseInt(btn.getAttribute('data-clue-q'));
                    state.activeClueQ = (state.activeClueQ === qNum) ? null : qNum;
                    renderPart6Passage(true);
                });
            });

            const clearClueBtn = document.getElementById('p6ClearClueBtn');
            if (clearClueBtn) {
                clearClueBtn.addEventListener('click', () => {
                    state.activeClueQ = null;
                    renderPart6Passage(true);
                });
            }

            // Review topic shortcut pills
            partInfoContent.querySelectorAll('.p6-review-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    const kind = btn.getAttribute('data-review-kind');
                    const id = btn.getAttribute('data-review-id');
                    const selector = kind === 'p6'
                        ? `.part6-topic-item[data-p6-topic="${id}"]`
                        : `.submenu-item[data-id="${id}"]`;
                    const targetNav = document.querySelector(selector);
                    if (targetNav) targetNav.click();
                });
            });

            // Tab switching
            partInfoContent.querySelectorAll('.p6-passage-tab').forEach(btn => {
                btn.addEventListener('click', () => {
                    state.passageIdx = parseInt(btn.getAttribute('data-pidx'));
                    state.activeClueQ = null;
                    if (Object.keys(state.answers).length > 0) persistPart6State();
                    renderPart6Passage();
                });
            });

            document.getElementById('p6PrevPassage').addEventListener('click', () => {
                if (state.passageIdx > 0) {
                    state.passageIdx--;
                    state.activeClueQ = null;
                    if (Object.keys(state.answers).length > 0) persistPart6State();
                    renderPart6Passage();
                }
            });

            document.getElementById('p6NextPassage').addEventListener('click', () => {
                if (state.passageIdx < testData.passages.length - 1) {
                    state.passageIdx++;
                    state.activeClueQ = null;
                    if (Object.keys(state.answers).length > 0) persistPart6State();
                    renderPart6Passage();
                }
            });

            document.getElementById('p6ResetBtn').addEventListener('click', () => {
                state.answers = {};
                state.reported = false;
                state.passageIdx = 0;
                state.activeClueQ = null;
                persistPart6State();
                renderPart6Passage();
            });

            // Option selection
            partInfoContent.querySelectorAll('.p6-opt-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const qNum = parseInt(btn.getAttribute('data-qnum'));
                    if (state.answers[qNum]) return;
                    const choice = btn.getAttribute('data-opt');
                    const qObj = p.questions.find(item => item.num === qNum);
                    const isCorrect = choice === qObj.answer;
                    state.answers[qNum] = { choice, isCorrect };
                    state.activeClueQ = qNum;

                    if (isCorrect) {
                        playSound('correct');
                        spawnConfetti(28);
                    } else {
                        playSound('incorrect');
                    }

                    if (Object.keys(state.answers).length === totalQuestions && !state.reported) {
                        state.reported = true;
                        const finalScore = Object.values(state.answers).filter(v => v.isCorrect).length;
                        const studentName = localStorage.getItem('studentName') || 'Ẩn danh';
                        submitToGoogleForm(studentName, `PART 06 - ${testData.title}`, 'Luyện đề Part 06', finalScore, totalQuestions);
                        if (finalScore / totalQuestions >= 0.75) {
                            spawnConfetti(90, true);
                        }
                    }

                    persistPart6State();
                    renderPart6Passage(true);
                });
            });
        }

        renderPart6Passage();
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    let pendingChapterId = null;
    let pendingTestId = null;
    let pendingPartUnlock = null;

    function normalizeVietnameseName(str) {
        if (!str) return '';
        return str
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .replace(/Đ/g, 'D')
            .toLowerCase()
            .replace(/\s+/g, ' ')
            .trim();
    }

    function getActiveStudentName() {
        const direct = localStorage.getItem('studentName') || sessionStorage.getItem('studentName') || '';
        if (direct) return direct;
        try {
            const sso = JSON.parse(localStorage.getItem('vstep_elearning_sso_v1') || 'null');
            if (sso && sso.studentName) return String(sso.studentName);
        } catch (_) {}
        return '';
    }

    function isThuTrangStudent(name) {
        const norm = normalizeVietnameseName(name || getActiveStudentName());
        if (!norm) return false;
        return norm === 'pham thi thu trang' || norm === 'pham thu trang' || norm === 'thu trang' || (norm.includes('thu trang') && norm.includes('pham'));
    }

    function _getStudentToeicGroup(name) {
        const norm = normalizeVietnameseName(name || getActiveStudentName());
        if (!norm) return '';
        if (norm.includes('caty') || norm.includes('yen nhi') || norm === 'nhi') return 'TOEIC-G1';
        if (isThuTrangStudent(norm)) return 'TOEIC-G2';
        if (norm.includes('hong phan')) return 'TOEIC-G3';
        return '';
    }

    function _getCachedToeicReadingUnlock(grp) {
        try {
            const raw = JSON.parse(localStorage.getItem('vstep_remote_unlock_toeicreadingpart5_v1') || 'null');
            if (raw && raw.groupCode === grp && raw.cfg && typeof raw.cfg === 'object') return raw.cfg;
        } catch (_) {}
        return null;
    }

    async function refreshRemoteToeicReadingUnlock() {
        if (window._trUnlockInFlight) return;
        const grp = _getStudentToeicGroup();
        if (!grp) return;
        let sso = null;
        try { sso = JSON.parse(localStorage.getItem('vstep_elearning_sso_v1') || 'null'); } catch (_) {}
        if (!sso || sso.isTeacher || sso.isDemo || !sso.classCode || !sso.classPassword || !sso.studentName || !sso.email) return;
        const apiUrl = 'https://script.google.com/macros/s/AKfycbyV8efK2p2EuHl24OVW3njDJfAl12OOsArvvxgXVX0du1aM1_EbmtkUrkac9d9uZLmL/exec';
        window._trUnlockInFlight = true;
        try {
            const resp = await fetch(`${apiUrl}?action=student_profile&classCode=${encodeURIComponent(sso.classCode)}&classPassword=${encodeURIComponent(sso.classPassword)}&studentName=${encodeURIComponent(sso.studentName)}&email=${encodeURIComponent(sso.email)}&_t=${Date.now()}`, { cache: 'no-store' });
            const res = await resp.json();
            if (res && res.ok && Array.isArray(res.assignments)) {
                const rec = res.assignments.find(a => {
                    if (!a || a.siteId !== '__UNLOCK_CFG__' || a.siteName !== 'toeicreadingpart5') return false;
                    try { const c = JSON.parse(a.instructions || '{}'); return c && c.g === grp; } catch (_) { return false; }
                });
                if (rec && rec.instructions) {
                    const cfg = JSON.parse(rec.instructions);
                    localStorage.setItem('vstep_remote_unlock_toeicreadingpart5_v1', JSON.stringify({ groupCode: grp, cfg, updatedAt: Date.now() }));
                    if (typeof updateLockStatusInSidebar === 'function') updateLockStatusInSidebar();
                }
            }
        } catch (_) {} finally { window._trUnlockInFlight = false; }
    }
    setTimeout(refreshRemoteToeicReadingUnlock, 800);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshRemoteToeicReadingUnlock(); });

    function isPartLocked(partNum) {
        if (partNum !== 6 && partNum !== 7) return false;
        if ((localStorage.getItem('studentClass') || sessionStorage.getItem('studentClass') || '').toUpperCase() === 'GV') return false;
        try {
            const sso = JSON.parse(localStorage.getItem('vstep_elearning_sso_v1') || 'null');
            if (sso && (sso.isTeacher || String(sso.classCode || '').toUpperCase() === 'GV')) return false;
            if (sessionStorage.getItem(`reading_part${partNum}_unlocked`) === 'true') return false;
        } catch (_) {}
        const grp = _getStudentToeicGroup();
        if (grp) {
            const rc = _getCachedToeicReadingUnlock(grp);
            if (rc) {
                if (partNum === 6 && typeof rc.p6 === 'boolean') return !rc.p6;
                if (partNum === 7 && typeof rc.p7 === 'boolean') return !rc.p7;
            }
        }
        // Part 06 is only open by default for Nhi and Caty
        if (partNum === 6) return !isCatyOrNhiStudent(getActiveStudentName());
        return isThuTrangStudent();
    }

    function requirePartUnlocked(partNum, onUnlocked) {
        if (!isPartLocked(partNum)) return false;
        pendingChapterId = null;
        pendingTestId = null;
        pendingPartUnlock = { partNum, onUnlocked };
        showPasswordModal(
            `PART 0${partNum} ĐANG TẠM KHÓA`,
            `Nội dung Part 0${partNum} hiện chưa mở cho tài khoản của bạn. Vui lòng hoàn thành Part 05 hoặc liên hệ Miss Nguyệt để mở khóa!`
        );
        return true;
    }

    function isCatyOrNhiStudent(name) {
        const norm = normalizeVietnameseName(name);
        if (!norm) return false;
        const words = norm.split(' ');
        return norm === 'caty' || norm === 'nhi' || words.includes('caty') || words.includes('nhi');
    }

    function getMaxDefaultUnlockedChapter() {
        return 13;
    }

    function getMaxDefaultUnlockedTest() {
        return 14;
    }

    function updateLockStatusInSidebar() {
        const maxUnlocked = getMaxDefaultUnlockedChapter();
        submenuItems.forEach(item => {
            const chId = parseInt(item.getAttribute('data-id'));
            if (isNaN(chId)) return;

            const lockIcon = item.querySelector('.lock-badge');
            if (lockIcon) lockIcon.remove();
            
            const titleText = item.getAttribute('data-title') || item.textContent.trim();
            item.setAttribute('data-title', titleText);

            if (chId > maxUnlocked) {
                const isUnlocked = localStorage.getItem(`chapter_${chId}_unlocked`) === 'true';
                if (!isUnlocked) {
                    item.innerHTML = `${titleText} <span class="lock-badge" style="color: var(--color-gold); margin-left: auto; font-size: 0.85rem; padding-left: 8px;"><i class="fa-solid fa-lock"></i></span>`;
                    item.style.display = 'flex';
                    item.style.alignItems = 'center';
                    item.style.justifyContent = 'space-between';
                } else {
                    item.innerHTML = `${titleText} <span class="lock-badge" style="color: var(--color-success); margin-left: auto; font-size: 0.85rem; padding-left: 8px;"><i class="fa-solid fa-lock-open"></i></span>`;
                    item.style.display = 'flex';
                    item.style.alignItems = 'center';
                    item.style.justifyContent = 'space-between';
                }
            } else {
                item.innerHTML = titleText;
                item.style.display = '';
                item.style.alignItems = '';
                item.style.justifyContent = '';
            }
        });

        const maxUnlockedTest = getMaxDefaultUnlockedTest();
        document.querySelectorAll('.test-item').forEach(item => {
            const testId = parseInt(item.getAttribute('data-test-id'));
            const lockIcon = item.querySelector('.lock-badge');
            if (lockIcon) lockIcon.remove();
            
            const titleText = item.getAttribute('data-title') || item.textContent.trim();
            item.setAttribute('data-title', titleText);
            const prefixIcon = testId <= 4 ? '<i class="fa-solid fa-square-poll-horizontal"></i>' : '<i class="fa-solid fa-file-signature"></i>';
            
            if (testId > maxUnlockedTest) {
                const isUnlocked = localStorage.getItem(`test_${testId}_unlocked`) === 'true';
                if (!isUnlocked) {
                    item.innerHTML = `<span style="display: flex; align-items: center; gap: 8px;">${prefixIcon} ${titleText}</span> <span class="lock-badge" style="color: var(--color-gold); margin-left: auto; font-size: 0.85rem; padding-left: 8px;"><i class="fa-solid fa-lock"></i></span>`;
                } else {
                    item.innerHTML = `<span style="display: flex; align-items: center; gap: 8px;">${prefixIcon} ${titleText}</span> <span class="lock-badge" style="color: var(--color-success); margin-left: auto; font-size: 0.85rem; padding-left: 8px;"><i class="fa-solid fa-lock-open"></i></span>`;
                }
            } else {
                item.innerHTML = `<span style="display: flex; align-items: center; gap: 8px;">${prefixIcon} ${titleText}</span>`;
            }
            item.style.display = 'flex';
            item.style.alignItems = 'center';
            item.style.justifyContent = 'space-between';
        });

        // Lock Part 06 & Part 07 in sidebar for Phạm Thị Thu Trang
        [6, 7].forEach(partNum => {
            const group = document.querySelector(`.part-group[data-part="${partNum}"]`);
            if (!group) return;
            const headerBtn = group.querySelector('.part-group-header');
            const leftBox = headerBtn ? headerBtn.querySelector('.part-header-left') : null;
            const existingLock = headerBtn ? headerBtn.querySelector('.part-lock-badge') : null;
            if (existingLock) existingLock.remove();

            if (isPartLocked(partNum)) {
                group.classList.remove('open');
                if (headerBtn) headerBtn.setAttribute('aria-expanded', 'false');
                if (leftBox) {
                    const badge = document.createElement('span');
                    badge.className = 'part-lock-badge';
                    badge.style.cssText = 'color: var(--color-gold); font-size: 0.82rem; margin-left: 4px;';
                    badge.innerHTML = '<i class="fa-solid fa-lock"></i>';
                    leftBox.appendChild(badge);
                }
            }
        });
    }

    function showTestView(testId) {
        const maxUnlockedTest = getMaxDefaultUnlockedTest();
        const isUnlocked = testId <= maxUnlockedTest || localStorage.getItem(`test_${testId}_unlocked`) === 'true';
        if (!isUnlocked) {
            pendingTestId = testId;
            const testName = testId <= 4 ? `BÀI ÔN TẬP 0${testId}` : `ETS 2024 – TEST ${String(testId - 4).padStart(2, '0')}`;
            showPasswordModal("ĐỀ THI BỊ KHÓA", `${testName} yêu cầu mật khẩu truy cập từ Miss Nguyệt.`);
            return;
        }
        currentChapter = null;
        activePart6Topic = null;
        currentTestIndex = testId - 1; // 0-indexed
        
        welcomeView.classList.remove('active');
        partInfoView.classList.remove('active');
        chapterView.classList.add('active');
        
        navHomeBtn.classList.remove('active');
        submenuItems.forEach(item => item.classList.remove('active'));
        
        // Highlight active test in sidebar
        document.querySelectorAll('.test-item').forEach(item => {
            if (parseInt(item.getAttribute('data-test-id')) === testId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Initialize Test Contents
        const testData = toeicTestsData[currentTestIndex];
        if (testId <= 4) {
            chapterSub.textContent = "PART 05 • LUYỆN TẬP (ÔN TẬP)";
        } else {
            chapterSub.textContent = "PART 05 • LUYỆN TẬP (ETS 2024)";
        }
        chapterTitle.textContent = testData.title;
        
        // Hide theory/homework tabs since it's a test
        document.querySelector('.tab-switcher').style.display = 'none';
        
        lessonContent.style.display = 'none';
        practiceContent.style.display = 'block';
        
        quizMode = 'test';
        initQuiz();
        
        // Close sidebar if on mobile
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    function showChapterView(chapterId) {
        const maxUnlocked = getMaxDefaultUnlockedChapter();
        if (chapterId > maxUnlocked) {
            const isUnlocked = localStorage.getItem(`chapter_${chapterId}_unlocked`) === 'true';
            if (!isUnlocked) {
                pendingChapterId = chapterId;
                const chName = `Chủ điểm ${chapterId < 10 ? '0' + chapterId : chapterId}`;
                showPasswordModal("CHỦ ĐIỂM BỊ KHÓA", `${chName} yêu cầu mật khẩu truy cập từ Miss Nguyệt.`);
                return;
            }
        }
        currentChapter = chapterId - 1; // 0-indexed
        activePart6Topic = null;
        currentTestIndex = null;
        welcomeView.classList.remove('active');
        partInfoView.classList.remove('active');
        chapterView.classList.add('active');
        
        navHomeBtn.classList.remove('active');
        submenuItems.forEach(item => {
            if (parseInt(item.getAttribute('data-id')) === chapterId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        document.querySelectorAll('.test-item').forEach(item => item.classList.remove('active'));

        // Initialize Chapter Contents
        const chapterData = toeicReadingData[currentChapter];
        chapterSub.textContent = `PART 05 • NỘI DUNG KIẾN THỨC - Chủ điểm ${chapterId < 10 ? '0' + chapterId : chapterId}`;
        chapterTitle.textContent = chapterData.title;
        
        // Restore tab switcher and default to Lesson tab
        document.querySelector('.tab-switcher').style.display = 'flex';
        tabHomeworkBtn.style.display = 'inline-flex';
        switchTab('lesson');
        currentSlideIndex = 0;
        renderSlide();
        
        // Close sidebar if on mobile
        if (window.innerWidth <= 992) {
            sidebar.classList.remove('open');
        }
    }

    navHomeBtn.addEventListener('click', showHomeView);
    startStudyingBtn.addEventListener('click', () => showChapterView(1));

    submenuItems.forEach(item => {
        item.addEventListener('click', () => {
            const chId = parseInt(item.getAttribute('data-id'));
            if (!isNaN(chId)) {
                showChapterView(chId);
                return;
            }
            const p6Topic = parseInt(item.getAttribute('data-p6-topic'));
            if (!isNaN(p6Topic)) {
                showPart6TopicView(p6Topic);
                return;
            }
            const p6Test = parseInt(item.getAttribute('data-p6-test'));
            if (!isNaN(p6Test)) {
                showPart6TestView(p6Test);
                return;
            }
            const sectionKey = item.getAttribute('data-section');
            if (sectionKey) {
                showPartSectionView(sectionKey);
            }
        });
    });

    document.querySelectorAll('.part-group-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const group = btn.closest('.part-group');
            const partNum = parseInt(group.getAttribute('data-part'));
            if (requirePartUnlocked(partNum, () => {
                group.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            })) {
                return;
            }
            const isOpen = group.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
        });
    });

    document.querySelectorAll('.part-subgroup-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const isOpen = btn.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(isOpen));
        });
    });

    document.querySelectorAll('.test-item').forEach(item => {
        item.addEventListener('click', () => {
            const testId = parseInt(item.getAttribute('data-test-id'));
            showTestView(testId);
        });
    });

    // --- 3. Tabs Swapping ---
    // --- 3. Tabs Swapping ---
    function switchTab(tabType) {
        stopPronunciation();
        if (tabType === 'lesson') {
            tabLessonBtn.classList.add('active');
            tabPracticeBtn.classList.remove('active');
            tabHomeworkBtn.classList.remove('active');
            lessonContent.style.display = 'block';
            practiceContent.style.display = 'none';
        } else if (tabType === 'practice') {
            tabLessonBtn.classList.remove('active');
            tabPracticeBtn.classList.add('active');
            tabHomeworkBtn.classList.remove('active');
            lessonContent.style.display = 'none';
            practiceContent.style.display = 'block';
            quizMode = 'practice';
            initQuiz();
        } else if (tabType === 'homework') {
            tabLessonBtn.classList.remove('active');
            tabPracticeBtn.classList.remove('active');
            tabHomeworkBtn.classList.add('active');
            lessonContent.style.display = 'none';
            practiceContent.style.display = 'block';
            quizMode = 'homework';
            initQuiz();
        }
    }

    // Enhance rendered slide with pill highlight synchronization
    function enhanceRenderedSlide() {
        // Auto-attach pronunciation icons to Part 5 suffix word cards as well
        slideContentArea.querySelectorAll('.suffix-word').forEach(el => {
            if (el.classList.contains('p6-speak') || el.querySelector('.p6-speak')) return;
            const raw = el.textContent.trim();
            if (!raw || /^\d+\./.test(raw)) return;
            el.classList.add('p6-speak');
            el.setAttribute('data-speak', raw);
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.setAttribute('title', 'Nghe phát âm chuẩn');
            const ico = document.createElement('i');
            ico.className = 'fa-solid fa-volume-high p6-speak-ico';
            el.appendChild(ico);
        });

        // Setup dynamic Pill Tag highlighting synchronization

        // Auto-attach pronunciation icons to Part 5 suffix word cards as well
        slideContentArea.querySelectorAll('.suffix-word').forEach(el => {
            if (el.classList.contains('p6-speak') || el.querySelector('.p6-speak')) return;
            const raw = el.textContent.trim();
            if (!raw || /^\d+\./.test(raw)) return;
            el.classList.add('p6-speak');
            el.setAttribute('data-speak', raw);
            el.setAttribute('role', 'button');
            el.setAttribute('tabindex', '0');
            el.setAttribute('title', 'Nghe phát âm chuẩn');
            const ico = document.createElement('i');
            ico.className = 'fa-solid fa-volume-high p6-speak-ico';
            el.appendChild(ico);
        });

        // Setup dynamic Pill Tag highlighting synchronization
        const pillItems = slideContentArea.querySelectorAll('.pill-item');
        pillItems.forEach(pill => {
            pill.addEventListener('click', () => {
                const strongEl = pill.querySelector('strong');
                let targetWord = strongEl ? strongEl.textContent.trim().toLowerCase() : '';
                if (!targetWord) {
                    targetWord = pill.textContent.split('(')[0].trim().toLowerCase();
                }
                
                if (!targetWord) return;

                const vocabs = slideContentArea.querySelectorAll('.hl-vocab');
                vocabs.forEach(vocab => {
                    const vocabText = vocab.textContent.trim().toLowerCase();
                    let isMatch = vocabText === targetWord || vocabText.includes(targetWord);
                    if (targetWord.includes('...')) {
                        const parts = targetWord.split('...').map(p => p.trim()).filter(Boolean);
                        isMatch = parts.some(p => vocabText.includes(p) || p.includes(vocabText));
                    }

                    if (isMatch) {
                        if (pill.classList.contains('active')) {
                            vocab.classList.add('glow-pulse');
                        } else {
                            vocab.classList.remove('glow-pulse');
                        }
                    }
                });
            });
        });
    }

    tabLessonBtn.addEventListener('click', () => switchTab('lesson'));
    tabPracticeBtn.addEventListener('click', () => switchTab('practice'));
    tabHomeworkBtn.addEventListener('click', () => switchTab('homework'));

    // --- 4. Slideshow Player Logic ---
    function formatSlideText(text) {
        const lines = text.split('\n');
        let html = '';
        let inList = false;
        
        lines.forEach(line => {
            const trimmed = line.trim();
            if (!trimmed) return;
            
            // Check list formatting
            if (trimmed.startsWith('-') || trimmed.startsWith('✦') || trimmed.startsWith('*') || /^\d+\./.test(trimmed)) {
                if (!inList) {
                    html += '<ul style="margin-left: 20px; margin-bottom: 16px;">';
                    inList = true;
                }
                const cleanLine = trimmed.replace(/^[-✦*\d\.]+\s*/, '');
                html += `<li style="margin-bottom: 8px; font-size: 1.05rem; color: var(--text-primary); line-height: 1.6;">${cleanLine}</li>`;
            } else {
                if (inList) {
                    html += '</ul>';
                    inList = false;
                }
                
                // Highlight structures or examples
                if (trimmed.startsWith('EXAMPLE:') || trimmed.startsWith('EX:') || trimmed.startsWith('EXAMPLE')) {
                    const content = trimmed.replace(/^EXAMPLE:?\s*|^EX:?\s*/i, '');
                    html += `
                    <div style="background: rgba(0, 242, 254, 0.03); border-left: 3px solid var(--color-cyan); padding: 16px 20px; margin: 16px 0; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
                        <strong style="color: var(--color-cyan); font-family: var(--font-heading); font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 6px;"><i class="fa-solid fa-lightbulb"></i> VÍ DỤ:</strong>
                        <span style="font-style: italic; font-size: 1.1rem; line-height: 1.6; color: var(--text-primary);">${content}</span>
                    </div>`;
                } else if (trimmed.startsWith('Cấu trúc:') || trimmed.startsWith('Cấu trúc chung:')) {
                    html += `
                    <div style="background: rgba(168, 85, 247, 0.05); border: 1px dashed rgba(168, 85, 247, 0.3); padding: 14px 18px; margin: 16px 0; border-radius: 10px; font-family: var(--font-heading); font-weight: 700; font-size: 1.1rem; color: var(--color-purple); display: inline-block;">
                        <i class="fa-solid fa-gears"></i> ${trimmed}
                    </div>`;
                } else if (trimmed.includes('to Vo') || trimmed.includes('Ving') || trimmed.includes('to V-ing') || trimmed.includes(' Vo ')) {
                    html += `<div style="font-family: var(--font-heading); font-weight: 700; font-size: 1.05rem; color: var(--color-cyan); background: rgba(87, 144, 171, 0.14); padding: 8px 16px; border-radius: 10px; display: inline-block; margin-bottom: 12px; border: 1px solid var(--border-color);">${trimmed}</div><br>`;
                } else {
                    html += `<p style="margin-bottom: 16px; font-size: 1.1rem; color: var(--text-primary); line-height: 1.7; font-weight: 500;">${trimmed}</p>`;
                }
            }
        });
        
        if (inList) {
            html += '</ul>';
        }
        
        return html;
    }

    function renderSlide() {
        const chapter = getActiveChapterObj();
        if (!chapter || !chapter.slides || chapter.slides.length === 0) {
            slideContentArea.innerHTML = '<p style="color: var(--text-secondary)">Chủ điểm này không có slide lý thuyết.</p>';
            return;
        }

        const slide = chapter.slides[currentSlideIndex];
        
        if (slide.is_example) {
            if (slide.is_multi) {
                // Render multi-question example slide
                slideContentArea.innerHTML = `
                    <div class="slide-header">${slide.title}</div>
                    <div class="slide-body interactive-example-container" style="display: flex; flex-direction: column; gap: 24px; padding-bottom: 10px;">
                        ${slide.questions.map((q, idx) => `
                            <div class="sub-question-card" style="background: rgba(255,255,255,0.015); border: 1px solid var(--border-color); padding: 20px; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); transition: border-color 0.2s;">
                                <div class="example-question-text" style="font-size: 1.15rem; margin-bottom: 16px; line-height: 1.6; font-weight: 600; color: var(--text-primary);">
                                    ${q.question_html.replace(/_{3,}/g, '<span class="blank-space">_ _ _ _</span>')}
                                </div>
                                
                                <div class="options-list q-options-${idx}" style="margin-top: 12px; gap: 14px; margin-bottom: 0;">
                                    <button class="option-item" data-opt="A" style="padding: 12px 18px; font-size: 1.05rem; border-radius: 14px;">
                                        <span class="option-badge" style="width: 26px; height: 26px; font-size: 0.9rem;">A</span>
                                        <span class="option-text">${q.options.A || ''}</span>
                                    </button>
                                    <button class="option-item" data-opt="B" style="padding: 12px 18px; font-size: 1.05rem; border-radius: 14px;">
                                        <span class="option-badge" style="width: 26px; height: 26px; font-size: 0.9rem;">B</span>
                                        <span class="option-text">${q.options.B || ''}</span>
                                    </button>
                                    <button class="option-item" data-opt="C" style="padding: 12px 18px; font-size: 1.05rem; border-radius: 14px;">
                                        <span class="option-badge" style="width: 26px; height: 26px; font-size: 0.9rem;">C</span>
                                        <span class="option-text">${q.options.C || ''}</span>
                                    </button>
                                    <button class="option-item" data-opt="D" style="padding: 12px 18px; font-size: 1.05rem; border-radius: 14px;">
                                        <span class="option-badge" style="width: 26px; height: 26px; font-size: 0.9rem;">D</span>
                                        <span class="option-text">${q.options.D || ''}</span>
                                    </button>
                                </div>
                                
                                <div class="explanation-panel q-explanation-${idx}" style="display: none; margin-top: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-left: 3.5px solid var(--color-success); border-radius: 10px; padding: 12px 18px; background: rgba(16, 185, 129, 0.03);">
                                    <div class="explanation-title" style="color: var(--color-success); font-family: var(--font-heading); font-size: 1rem; font-weight: 700; margin-bottom: 4px;">
                                        <i class="fa-solid fa-circle-check"></i> ĐÁP ÁN ĐÚNG: ${q.correct_answer}. ${q.options[q.correct_answer]}
                                    </div>
                                    <div class="explanation-text" style="font-size: 0.95rem; line-height: 1.5; color: var(--text-secondary);">
                                        ${q.explanation_html}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `;

                // Attach handlers for each multi question
                slide.questions.forEach((q, idx) => {
                    const optButtons = slideContentArea.querySelectorAll(`.q-options-${idx} .option-item`);
                    const explanationBox = slideContentArea.querySelector(`.q-explanation-${idx}`);
                    
                    optButtons.forEach(btn => {
                        btn.addEventListener('click', () => {
                            const selectedLetter = btn.getAttribute('data-opt');
                            if (selectedLetter === q.correct_answer) {
                                btn.classList.add('correct');
                                btn.querySelector('.option-badge').innerHTML = '<i class="fa-solid fa-check"></i>';
                                
                                // Disable siblings
                                optButtons.forEach(b => b.disabled = true);
                                
                                playSound('correct');
                                spawnConfetti(30);
                                explanationBox.style.display = 'block';
                            } else {
                                btn.classList.add('incorrect');
                                btn.classList.add('shake');
                                btn.querySelector('.option-badge').innerHTML = '<i class="fa-solid fa-xmark"></i>';
                                
                                playSound('incorrect');
                                setTimeout(() => {
                                    btn.classList.remove('shake');
                                }, 400);
                            }
                        });
                    });
                });
            } else {
                // Render single-question example slide
                slideContentArea.innerHTML = `
                    <div class="slide-header">${slide.title}</div>
                    <div class="slide-body interactive-example-container">
                        <div class="example-question-text" style="font-size: 1.2rem; margin-bottom: 20px; line-height: 1.6; color: var(--text-primary);">
                            ${slide.question_html.replace(/_{3,}/g, '<span class="blank-space">_ _ _ _</span>')}
                        </div>
                        
                        <div class="options-list interactive-example-options" style="margin-top: 16px; margin-bottom: 20px;">
                            <button class="option-item" data-opt="A">
                                <span class="option-badge">A</span>
                                <span class="option-text">${slide.options.A || ''}</span>
                            </button>
                            <button class="option-item" data-opt="B">
                                <span class="option-badge">B</span>
                                <span class="option-text">${slide.options.B || ''}</span>
                            </button>
                            <button class="option-item" data-opt="C">
                                <span class="option-badge">C</span>
                                <span class="option-text">${slide.options.C || ''}</span>
                            </button>
                            <button class="option-item" data-opt="D">
                                <span class="option-badge">D</span>
                                <span class="option-text">${slide.options.D || ''}</span>
                            </button>
                        </div>
                        
                        <div class="explanation-panel example-explanation" style="display: none; margin-top: 20px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-left: 3.5px solid var(--color-success); border-radius: 12px; padding: 14px 20px; background: rgba(16, 185, 129, 0.03);">
                            <div class="explanation-title" style="color: var(--color-success); font-family: var(--font-heading); font-size: 1.05rem; font-weight: 700; margin-bottom: 6px;">
                                <i class="fa-solid fa-circle-check"></i> ĐÁP ÁN ĐÚNG: ${slide.correct_answer}. ${slide.options[slide.correct_answer]}
                            </div>
                            <div class="explanation-text" style="font-size: 1rem; line-height: 1.6; color: var(--text-secondary);">
                                ${slide.explanation_html}
                            </div>
                        </div>
                    </div>
                `;

                const optButtons = slideContentArea.querySelectorAll('.interactive-example-options .option-item');
                const explanationBox = slideContentArea.querySelector('.example-explanation');
                
                optButtons.forEach(btn => {
                    btn.addEventListener('click', () => {
                        const selectedLetter = btn.getAttribute('data-opt');
                        if (selectedLetter === slide.correct_answer) {
                            btn.classList.add('correct');
                            btn.querySelector('.option-badge').innerHTML = '<i class="fa-solid fa-check"></i>';
                            
                            // Disable siblings
                            optButtons.forEach(b => b.disabled = true);
                            
                            playSound('correct');
                            spawnConfetti(45);
                            explanationBox.style.display = 'block';
                        } else {
                            btn.classList.add('incorrect');
                            btn.classList.add('shake');
                            btn.querySelector('.option-badge').innerHTML = '<i class="fa-solid fa-xmark"></i>';
                            
                            playSound('incorrect');
                            setTimeout(() => {
                                btn.classList.remove('shake');
                            }, 400);
                        }
                    });
                });
            }
        } else {
            // Render regular theory slide
            slideContentArea.innerHTML = `
                <div class="slide-header">${slide.title}</div>
                <div class="slide-body">${slide.html_content || ''}</div>
            `;
            
            // Execute scripts inside the slide body so that interactive elements work
            const scripts = slideContentArea.querySelectorAll('script');
            scripts.forEach(oldScript => {
                const newScript = document.createElement('script');
                Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
                newScript.appendChild(document.createTextNode(oldScript.innerHTML));
                oldScript.parentNode.replaceChild(newScript, oldScript);
            });
        }

        // Update progress bar
        const totalSlides = chapter.slides.length;
        const progressPercent = ((currentSlideIndex + 1) / totalSlides) * 100;
        slideProgressBarFill.style.width = `${progressPercent}%`;
        slideProgressText.textContent = `Trang ${currentSlideIndex + 1} / ${totalSlides}`;

        // Disable buttons accordingly
        prevSlideBtn.disabled = currentSlideIndex === 0;
        nextSlideBtn.disabled = currentSlideIndex === totalSlides - 1;

        // Enhance slide with audio pronunciation and dynamic highlight syncing
        enhanceRenderedSlide();
    }

    prevSlideBtn.addEventListener('click', () => {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            renderSlide();
        }
    });

    nextSlideBtn.addEventListener('click', () => {
        const chapter = getActiveChapterObj();
        if (currentSlideIndex < chapter.slides.length - 1) {
            currentSlideIndex++;
            renderSlide();
        }
    });

    // --- 5. Practice Quiz Logic ---
    function persistCurrentQuiz(total, completed = false) {
        const meta = getCurrentQuizMeta();
        if (!meta) return;
        const prev = ReadingProgressManager.getEntry(meta.part, meta.key);
        ReadingProgressManager.setEntry(meta.part, meta.key, {
            title: meta.title,
            quizMode: quizMode,
            answers: Object.assign({}, quizAnswers),
            currentQuestionIndex: currentQuestionIndex,
            score: quizScore,
            total: total,
            completed: completed,
            bestScore: Math.max((prev && prev.bestScore) || 0, completed ? quizScore : 0)
        });
    }

    function initQuiz(forceReset = false) {
        let db = [];
        if (quizMode === 'test') {
            const test = toeicTestsData[currentTestIndex];
            db = test ? (test.questions || []) : [];
        } else {
            const chapter = getActiveChapterObj();
            db = quizMode === 'homework' ? (chapter.homework || []) : (chapter.questions || []);
        }
        currentQuestionIndex = 0;
        quizScore = 0;
        quizAnswers = {};
        
        if (db.length === 0) {
            quizActiveArea.style.display = 'none';
            quizSummaryArea.style.display = 'none';
            quizPlaceholderArea.style.display = 'block';
            
            const pTitle = quizPlaceholderArea.querySelector('.welcome-title');
            const pText = quizPlaceholderArea.querySelector('.summary-text');
            if (quizMode === 'homework') {
                pTitle.textContent = "Bài tập về nhà";
                pText.textContent = "Bài tập về nhà cho chủ điểm này đang được biên soạn bởi Miss Nguyệt và sẽ được cập nhật trong thời gian sớm nhất! Vui lòng ôn tập kỹ lý thuyết trong phần Bài học.";
            } else {
                pTitle.textContent = "Bài tập ôn luyện";
                pText.textContent = "Hệ thống bài tập tự luyện cho chủ điểm này đang được biên soạn bởi Miss Nguyệt và sẽ được cập nhật trong thời gian sớm nhất! Vui lòng ôn tập kỹ lý thuyết trong phần Bài học.";
            }
            return;
        }

        const meta = getCurrentQuizMeta();
        const saved = (!forceReset && meta) ? ReadingProgressManager.getEntry(meta.part, meta.key) : null;
        if (forceReset && meta) {
            persistCurrentQuiz(db.length, false);
        } else if (saved && saved.answers && Object.keys(saved.answers).length > 0) {
            quizAnswers = Object.assign({}, saved.answers);
            quizScore = Object.values(quizAnswers).filter(a => a && a.isCorrect).length;
            if (saved.completed) {
                quizPlaceholderArea.style.display = 'none';
                showQuizSummary(true);
                return;
            }
            currentQuestionIndex = Math.min(saved.currentQuestionIndex || 0, db.length - 1);
        }

        quizActiveArea.style.display = 'block';
        quizSummaryArea.style.display = 'none';
        quizPlaceholderArea.style.display = 'none';
        
        renderQuestion();
    }

    // Return to lesson slideshow from placeholder page
    backToLessonFromPlaceholderBtn.addEventListener('click', () => {
        switchTab('lesson');
    });

    function renderQuestion() {
        let db = [];
        if (quizMode === 'test') {
            const test = toeicTestsData[currentTestIndex];
            db = test ? (test.questions || []) : [];
        } else {
            const chapter = getActiveChapterObj();
            db = quizMode === 'homework' ? (chapter.homework || []) : (chapter.questions || []);
        }
        const question = db[currentQuestionIndex];
        selectedOption = null;
        
        // Reset panels
        explanationPanel.classList.remove('active');
        nextQuestionBtn.style.display = 'none';

        // Update Progress
        const displayNum = quizMode === 'test' ? (101 + currentQuestionIndex) : (currentQuestionIndex + 1);
        quizProgressText.textContent = quizMode === 'test' ? `Câu ${displayNum} (Tổng: ${db.length} câu)` : `Câu hỏi ${currentQuestionIndex + 1} / ${db.length}`;
        quizScoreText.textContent = `${quizScore} / ${currentQuestionIndex}`;

        // Format Question sentence to style '____'
        let formattedQ = question.question;
        formattedQ = formattedQ.replace(/_{3,}/g, '<span class="blank-space">_ _ _ _</span>');

        questionText.innerHTML = formattedQ;

        // Render Options
        const savedAns = quizAnswers[currentQuestionIndex] || null;
        quizScoreText.textContent = `${quizScore} / ${Object.keys(quizAnswers).length}`;

        optionsList.innerHTML = '';
        Object.keys(question.options).forEach(key => {
            const val = question.options[key];
            const optBtn = document.createElement('button');
            optBtn.className = 'option-item';
            optBtn.innerHTML = `
                <div class="option-badge">${key}</div>
                <div class="option-text-val">${val}</div>
            `;
            if (savedAns) {
                optBtn.classList.add('disabled');
                if (key === question.answer) optBtn.classList.add('correct');
                else if (key === savedAns.choice) optBtn.classList.add('incorrect');
            } else {
                optBtn.addEventListener('click', () => selectOption(key, optBtn));
            }
            optionsList.appendChild(optBtn);
        });

        if (savedAns) {
            selectedOption = savedAns.choice;
            explanationText.innerHTML = question.explanation;
            explanationPanel.classList.add('active');
            nextQuestionBtn.style.display = 'inline-flex';
            nextQuestionBtn.innerHTML = currentQuestionIndex === db.length - 1
                ? 'Xem kết quả <i class="fa-solid fa-circle-check"></i>'
                : 'Câu tiếp theo <i class="fa-solid fa-arrow-right"></i>';
        }
    }

    function selectOption(choice, element) {
        if (selectedOption !== null) return; // Prevent multiple clicks
        
        selectedOption = choice;
        let db = [];
        if (quizMode === 'test') {
            const test = toeicTestsData[currentTestIndex];
            db = test ? (test.questions || []) : [];
        } else {
            const chapter = getActiveChapterObj();
            db = quizMode === 'homework' ? (chapter.homework || []) : (chapter.questions || []);
        }
        const question = db[currentQuestionIndex];
        const isCorrect = choice === question.answer;
        const quizCard = document.querySelector('.quiz-card');

        quizAnswers[currentQuestionIndex] = { choice, isCorrect };

        // Visual feedback
        if (isCorrect) {
            quizScore++;
            element.classList.add('correct');
            // Spawn celebration confetti
            playSound('correct');
            spawnConfetti(35);
        } else {
            element.classList.add('incorrect');
            // Shake the quiz card to draw attention
            quizCard.classList.add('shake');
            setTimeout(() => quizCard.classList.remove('shake'), 450);
            
            playSound('incorrect');
            // Highlight correct choice
            const optionBtns = optionsList.querySelectorAll('.option-item');
            optionBtns.forEach(btn => {
                const badgeText = btn.querySelector('.option-badge').textContent;
                if (badgeText === question.answer) {
                    btn.classList.add('correct');
                }
            });
        }

        // Disable options
        const optionBtns = optionsList.querySelectorAll('.option-item');
        optionBtns.forEach(btn => btn.classList.add('disabled'));

        // Update Score counters & auto-save progress
        quizScoreText.textContent = `${quizScore} / ${Object.keys(quizAnswers).length}`;
        persistCurrentQuiz(db.length, false);

        // Reveal grammar explanation
        explanationText.innerHTML = question.explanation;
        explanationPanel.classList.add('active');

        // Show Next / Finish button
        nextQuestionBtn.style.display = 'inline-flex';
        if (currentQuestionIndex === db.length - 1) {
            nextQuestionBtn.innerHTML = 'Xem kết quả <i class="fa-solid fa-circle-check"></i>';
        } else {
            nextQuestionBtn.innerHTML = 'Câu tiếp theo <i class="fa-solid fa-arrow-right"></i>';
        }
    }

    nextQuestionBtn.addEventListener('click', () => {
        let db = [];
        if (quizMode === 'test') {
            const test = toeicTestsData[currentTestIndex];
            db = test ? (test.questions || []) : [];
        } else {
            const chapter = getActiveChapterObj();
            db = quizMode === 'homework' ? (chapter.homework || []) : (chapter.questions || []);
        }
        if (currentQuestionIndex < db.length - 1) {
            currentQuestionIndex++;
            persistCurrentQuiz(db.length, false);
            renderQuestion();
        } else {
            showQuizSummary(false);
        }
    });

    function showQuizSummary(fromRestore = false) {
        let db = [];
        let titleLabel = "";
        if (quizMode === 'test') {
            const test = toeicTestsData[currentTestIndex];
            db = test ? (test.questions || []) : [];
            titleLabel = test ? test.title : "ETS 2024 Test";
        } else {
            const chapter = getActiveChapterObj();
            db = quizMode === 'homework' ? (chapter.homework || []) : (chapter.questions || []);
            titleLabel = chapter ? chapter.title : "Chủ điểm";
        }
        quizActiveArea.style.display = 'none';
        quizSummaryArea.style.display = 'block';

        summaryScore.textContent = quizScore;
        summaryTotal.textContent = db.length;

        const studentName = localStorage.getItem('studentName') || 'Ẩn danh';
        const quizTypeLabel = quizMode === 'test' ? 'Đề thi thử Part 5' : (quizMode === 'homework' ? 'Bài tập về nhà' : 'Luyện tập');
        if (!fromRestore) {
            persistCurrentQuiz(db.length, true);
            submitToGoogleForm(studentName, titleLabel, quizTypeLabel, quizScore, db.length);
        }

        // Populate report fields for screenshots
        const reportStudentName = document.getElementById('reportStudentName');
        const reportChapterTitle = document.getElementById('reportChapterTitle');
        const reportQuizType = document.getElementById('reportQuizType');
        const reportTimestamp = document.getElementById('reportTimestamp');
        
        if (reportStudentName) reportStudentName.textContent = studentName;
        if (reportChapterTitle) reportChapterTitle.textContent = titleLabel;
        if (reportQuizType) {
            reportQuizType.textContent = quizTypeLabel;
            if (quizMode === 'test') {
                reportQuizType.style.color = 'var(--color-cyan)';
            } else if (quizMode === 'homework') {
                reportQuizType.style.color = 'var(--color-purple)';
            } else {
                reportQuizType.style.color = 'var(--color-gold)';
            }
        }
        if (reportTimestamp) {
            const now = new Date();
            const timeStr = now.toTimeString().split(' ')[0];
            const dateStr = now.toLocaleDateString('vi-VN');
            reportTimestamp.textContent = `${timeStr} - ${dateStr}`;
        }

        // Custom commentary based on performance
        const pct = (quizScore / db.length) * 100;
        
        // Custom message based on mode
        const summaryTitleEl = quizSummaryArea.querySelector('.welcome-title');
        if (quizMode === 'test') {
            summaryTitleEl.textContent = "Hoàn thành Đề thi thử!";
            let levelBadge = "";
            let evaluationText = "";
            
            if (pct === 100) {
                levelBadge = `<span style="background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Năng lực: XUẤT SẮC (30/30)</span>`;
                evaluationText = `Quá đỉnh! Bạn đã làm đúng tuyệt đối toàn bộ 30 câu Part 5 của đề thi này. Phản xạ ngữ pháp và từ vựng của bạn đã đạt mức chuyên nghiệp 990 TOEIC!`;
            } else if (pct >= 80) {
                levelBadge = `<span style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Năng lực: MỤC TIÊU 750+ (${quizScore}/30)</span>`;
                evaluationText = `Chúc mừng bạn! Kết quả này cho thấy bạn có nền tảng cực kỳ vững chắc và phản xạ nhạy bén. Hãy rà soát lại các câu sai để tối ưu thời gian làm bài nhé!`;
            } else if (pct >= 60) {
                levelBadge = `<span style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Năng lực: MỤC TIÊU 600+ (${quizScore}/30)</span>`;
                evaluationText = `Khá tốt! Bạn đã đạt trên trung bình. Để nâng lên mức 750+, hãy tập trung củng cố thêm vốn từ vựng thương mại và các collocations nâng cao.`;
            } else {
                levelBadge = `<span style="background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Năng lực: CẦN CỐ GẮNG (${quizScore}/30)</span>`;
                evaluationText = `Bạn cần ôn tập kỹ lại các chủ điểm ngữ pháp ở phần dưới để cải thiện điểm số. Đừng nản chí, hãy kiên trì ôn luyện nhé!`;
            }
            
            summaryComment.innerHTML = `
                <div style="margin-top: 15px;">
                    ${levelBadge}
                    <div style="font-size: 1.05rem; line-height: 1.6; color: var(--text-secondary); max-width: 550px; margin: 0 auto; text-align: center;">
                        <strong>Đánh giá năng lực:</strong> ${evaluationText}
                    </div>
                </div>
            `;
        } else if (quizMode === 'homework') {
            summaryTitleEl.textContent = "Hoàn thành Bài tập về nhà!";
            let encouragementText = "";
            let emoji = "";
            
            if (pct === 100) {
                emoji = "🌟";
                encouragementText = `Ôi tuyệt vời quá! Bạn làm đúng hết sạch rồi! Trí thông minh và sự nỗ lực của bạn thực sự khiến Miss Nguyệt rất tự hào. Hãy giữ vững phong độ đỉnh cao này cho các chủ điểm tiếp theo nhé!`;
            } else if (pct >= 80) {
                emoji = "🎉";
                encouragementText = `Kết quả rất đáng nể nha! Bạn chỉ suýt soát đạt điểm tối đa thôi đó. Miss Nguyệt tin chắc rằng nếu xem lại kỹ các câu làm sai và rút kinh nghiệm, lần sau bạn sẽ đạt điểm số tuyệt đối 20/20 một cách dễ dàng. Tiếp tục cố gắng nhé!`;
            } else if (pct >= 50) {
                emoji = "🌻";
                encouragementText = `Làm được thế này là tiến bộ nhiều rồi nè! Đừng lo lắng về các lỗi sai nhé, vì mỗi lần làm sai là một lần mình nhớ sâu và lâu hơn. Đọc kỹ lại lời giải chi tiết của cô Nguyệt và tiếp tục vững bước nha!`;
            } else {
                emoji = "💖";
                encouragementText = `Không sao cả đâu bạn ơi! Chặng đường chinh phục TOEIC luôn cần sự bền bỉ. Mới đầu có thể hơi khó khăn, nhưng Miss Nguyệt tin chỉ cần bạn kiên trì đọc lại bài học và thử sức lại lần nữa, điểm số sẽ tăng lên rõ rệt. Cố gắng lên nào!`;
            }
            
            summaryComment.innerHTML = `
                <div style="margin-top: 15px; padding: 15px 20px; background: rgba(255,255,255,0.02); border: 1px dashed var(--border-color); border-radius: 16px; max-width: 550px; margin: 15px auto 0 auto;">
                    <div style="font-size: 2.2rem; margin-bottom: 10px;">${emoji}</div>
                    <div style="font-size: 1.05rem; line-height: 1.6; color: var(--text-secondary); text-align: center;">
                        <strong style="color: var(--color-purple);">Lời khích lệ từ Miss Nguyệt:</strong><br>
                        <span style="font-style: italic;">"${encouragementText}"</span>
                    </div>
                </div>
            `;
        } else {
            summaryTitleEl.textContent = "Hoàn thành Luyện tập!";
            let levelBadge = "";
            let evaluationText = "";
            
            if (pct === 100) {
                levelBadge = `<span style="background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Mức độ: XUẤT SẮC (100%)</span>`;
                evaluationText = `Bạn đã hoàn thành xuất sắc! Khả năng nhận diện dấu hiệu ngữ pháp và áp dụng quy tắc phân tích câu đạt độ chính xác tuyệt đối. Bạn đã hoàn toàn sẵn sàng chinh phục các chủ điểm nâng cao tiếp theo.`;
            } else if (pct >= 80) {
                levelBadge = `<span style="background: rgba(59, 130, 246, 0.15); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Mức độ: GIỎI (${Math.round(pct)}%)</span>`;
                evaluationText = `Khả năng vận dụng kiến thức rất tốt! Bạn phản xạ nhanh với các dạng câu hỏi, chỉ cần lưu ý kỹ một vài lỗi nhỏ (bẫy từ vựng hoặc các trường hợp đặc biệt) để đạt điểm số tối đa.`;
            } else if (pct >= 50) {
                levelBadge = `<span style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; border: 1px solid rgba(245, 158, 11, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Mức độ: KHÁ (${Math.round(pct)}%)</span>`;
                evaluationText = `Bạn đã nắm được nền tảng ngữ pháp cơ bản của chủ điểm. Tuy nhiên, mức độ vận dụng chưa thực sự ổn định khi gặp các câu có cấu trúc phức tạp. Hãy dành chút thời gian xem lại chi tiết phần giải thích câu ở các lỗi sai.`;
            } else {
                levelBadge = `<span style="background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); font-size: 0.95rem; padding: 6px 14px; border-radius: 99px; font-weight: 700; display: inline-block; margin-bottom: 12px;">Mức độ: TRUNG BÌNH (${Math.round(pct)}%)</span>`;
                evaluationText = `Mức độ vận dụng kiến thức còn hạn chế. Bạn dễ bị nhầm lẫn giữa các loại từ hoặc chia sai các cấu trúc cốt lõi. Hãy xem lại phần Lý thuyết và kiên trì làm lại bài tập để củng cố nhé!`;
            }
            
            summaryComment.innerHTML = `
                <div style="margin-top: 15px;">
                    ${levelBadge}
                    <div style="font-size: 1.05rem; line-height: 1.6; color: var(--text-secondary); max-width: 550px; margin: 0 auto; text-align: center;">
                        <strong>Đánh giá năng lực:</strong> ${evaluationText}
                    </div>
                </div>
            `;
        }

        if (pct === 100) {
            // Continuous celebrations!
            let count = 0;
            const interval = setInterval(() => {
                spawnConfetti(40, true); // Gold only
                count++;
                if (count > 6) clearInterval(interval);
            }, 450);
        } else if (pct >= 80) {
            spawnConfetti(60);
        } else if (pct >= 50) {
            spawnConfetti(35);
        }
    }

    retryQuizBtn.addEventListener('click', () => initQuiz(true));
    backToLessonBtn.addEventListener('click', () => switchTab('lesson'));

    // --- Google Form Auto-reporting Submitter ---
    function submitToGoogleForm(studentName, chapterTitle, quizType, score, total) {
        if ((localStorage.getItem('studentClass') || '').toUpperCase() === 'GV') return;
        const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfDHLX7j91RApmGiu7OT83fJ7r5outpA6-pDtrdDO_Us7x7WA/formResponse";
        const entryId = "entry.388968236";
        const reportValue = `${studentName} - ${chapterTitle} - ${quizType} - ${score}/${total}`;
        
        const iframe = document.createElement('iframe');
        iframe.name = 'hidden_iframe';
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
        
        const form = document.createElement('form');
        form.action = formUrl;
        form.method = 'POST';
        form.target = 'hidden_iframe';
        
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = entryId;
        input.value = reportValue;
        
        form.appendChild(input);
        document.body.appendChild(form);
        form.submit();
        
        setTimeout(() => {
            if (form.parentNode) document.body.removeChild(form);
            if (iframe.parentNode) document.body.removeChild(iframe);
        }, 1000);
    }

    // --- Progress Backup Modal Actions (Export / Import / Reset) ---
    function buildReadingBackupPayload() {
        const payload = Object.assign({}, ReadingProgressManager.data, {
            studentName: localStorage.getItem('studentName') || ReadingProgressManager.data.studentName || 'HocVien',
            studentClass: localStorage.getItem('studentClass') || ReadingProgressManager.data.studentClass || '',
            lastSaved: new Date().toISOString(),
            lastSavedFormatted: ReadingProgressManager.formatDate(new Date())
        });
        try {
            const g = localStorage.getItem('flower_garden_data_v1') || localStorage.getItem('flower_garden_toeic_v1');
            if (g) payload.flowerGarden = JSON.parse(g);
        } catch (_) {}
        return payload;
    }

    function applyRestoredReadingProgress(parsed) {
        if (!parsed || typeof parsed !== 'object' || (!parsed.part5 && !parsed.part6 && !parsed.part7)) {
            alert('⚠️ Dữ liệu sao lưu TOEIC Reading không hợp lệ!');
            return;
        }
        const p5 = parsed.part5 && typeof parsed.part5 === 'object' ? parsed.part5 : {};
        const p6 = parsed.part6 && typeof parsed.part6 === 'object' ? parsed.part6 : {};
        const p7 = parsed.part7 && typeof parsed.part7 === 'object' ? parsed.part7 : {};
        const countDone = (b) => Object.values(b).filter(e => e && e.answers && Object.keys(e.answers).length > 0).length;
        const msg = `XÁC NHẬN KHÔI PHỤC TIẾN ĐỘ TOEIC READING:\n\n` +
            `• Học viên: ${parsed.studentName || 'Học viên'}\n` +
            `• Part 05: ${countDone(p5)} bài | Part 06: ${countDone(p6)} bài | Part 07: ${countDone(p7)} bài\n` +
            `• Thời gian sao lưu: ${parsed.lastSavedFormatted || 'Không rõ'}\n\n` +
            `Nạp dữ liệu này vào trình duyệt?`;
        if (!confirm(msg)) return;

        ReadingProgressManager.data.part5 = p5;
        ReadingProgressManager.data.part6 = p6;
        ReadingProgressManager.data.part7 = p7;
        if (parsed.studentName) ReadingProgressManager.data.studentName = parsed.studentName;
        if (parsed.studentClass) ReadingProgressManager.data.studentClass = parsed.studentClass;
        if (parsed.flowerGarden) {
            try {
                const rawG = JSON.stringify(parsed.flowerGarden);
                localStorage.setItem('flower_garden_data_v1', rawG);
                localStorage.setItem('flower_garden_toeic_v1', rawG);
            } catch (_) {}
        }
        ReadingProgressManager.save();
        alert('✅ Đã khôi phục tiến độ TOEIC Reading thành công!');
    }

    window.openReadingProgressModal = function() {
        ReadingProgressManager.updateUI();
        const ov = document.getElementById('progressBackupOverlay');
        if (ov) ov.style.display = 'flex';
    };

    window.closeReadingProgressModal = function() {
        const ov = document.getElementById('progressBackupOverlay');
        if (ov) ov.style.display = 'none';
    };

    window.exportReadingProgressJSON = function() {
        try {
            const payload = buildReadingBackupPayload();
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
            const slug = (payload.studentName || 'HocVien').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '_');
            const now = new Date();
            const p = (n) => String(n).padStart(2, '0');
            const fileName = `TOEIC_Reading_TienDo_${slug}_${now.getFullYear()}${p(now.getMonth() + 1)}${p(now.getDate())}_${p(now.getHours())}${p(now.getMinutes())}.json`;
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        } catch (e) {
            alert('⚠️ Không thể tạo file sao lưu: ' + e.message);
        }
    };

    window.copyReadingProgressCode = function() {
        try {
            const payload = buildReadingBackupPayload();
            const code = 'TOEIC_READING_BACKUP::' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code)
                    .then(() => alert('📋 Đã sao chép mã sao lưu TOEIC Reading!'))
                    .catch(() => prompt('Sao chép mã sao lưu này:', code));
            } else {
                prompt('Sao chép mã sao lưu này:', code);
            }
        } catch (e) {
            alert('⚠️ Không thể tạo mã sao lưu: ' + e.message);
        }
    };

    window.toggleReadingPasteCode = function() {
        const sec = document.getElementById('readingPasteCodeSection');
        if (!sec) return;
        sec.style.display = sec.style.display === 'none' ? 'block' : 'none';
        if (sec.style.display === 'block') {
            const ta = document.getElementById('readingProgressCodeTextarea');
            if (ta) ta.focus();
        }
    };

    window.handleReadingProgressFile = function(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                applyRestoredReadingProgress(JSON.parse(e.target.result));
                event.target.value = '';
            } catch (err) {
                alert('⚠️ File sao lưu không đúng định dạng JSON.');
            }
        };
        reader.readAsText(file);
    };

    window.importReadingProgressFromCode = function() {
        const ta = document.getElementById('readingProgressCodeTextarea');
        const raw = ta ? ta.value.trim() : '';
        if (!raw) {
            alert('Vui lòng dán mã sao lưu vào ô nhập!');
            return;
        }
        try {
            const jsonStr = raw.startsWith('TOEIC_READING_BACKUP::')
                ? decodeURIComponent(escape(atob(raw.slice('TOEIC_READING_BACKUP::'.length))))
                : raw;
            applyRestoredReadingProgress(JSON.parse(jsonStr));
            ta.value = '';
            window.toggleReadingPasteCode();
        } catch (_) {
            alert('⚠️ Mã sao lưu không hợp lệ!');
        }
    };

    window.confirmResetReadingProgress = function() {
        if (!confirm('⚠️ Bạn có chắc muốn xóa toàn bộ tiến độ Part 05, 06 & 07 trên trình duyệt này không?')) return;
        if (!confirm('Xác nhận lần 2: Toàn bộ kết quả đã lưu sẽ về 0. Tiếp tục?')) return;
        ReadingProgressManager.resetAll();
        alert('🔄 Đã đặt lại toàn bộ tiến độ TOEIC Reading.');
    };

    const readingBackupOv = document.getElementById('progressBackupOverlay');
    if (readingBackupOv) {
        readingBackupOv.addEventListener('click', (e) => {
            if (e.target === readingBackupOv) window.closeReadingProgressModal();
        });
    }

    // --- Name & Class Entry Overlay Handling ---
    const ALLOWED_STUDENT_CLASSES = ['TOEIC', 'TOEIC2026'];
    const nameEntryOverlay = document.getElementById('nameEntryOverlay');
    const studentNameInput = document.getElementById('studentNameInput');
    const nameInputError = document.getElementById('nameInputError');
    const studentClassInput = document.getElementById('studentClassInput');
    const classInputError = document.getElementById('classInputError');
    const startLearningBtn = document.getElementById('startLearningBtn');
    const sidebarProfileBox = document.getElementById('sidebarProfileBox');
    const sidebarStudentRole = document.getElementById('sidebarStudentRole');
    const sidebarStudentName = document.getElementById('sidebarStudentName');
    const profileAvatar = document.getElementById('profileAvatar');
    const changeNameBtn = document.getElementById('changeNameBtn');

    function isTeacherAccountName(name) {
        const norm = normalizeVietnameseName(name);
        if (!norm) return false;
        return norm === 'ptmn' ||
            norm === 'gv' ||
            norm === 'giao vien' ||
            norm === 'teacher' ||
            norm === 'co nguyet' ||
            norm === 'miss nguyet' ||
            norm === 'ms nguyet' ||
            norm === 'nguyet pham' ||
            norm === 'pham thi minh nguyet' ||
            norm === 'pham minh nguyet' ||
            norm === 'minh nguyet' ||
            norm === 'missnguyet2026' ||
            norm === 'ptmn2026' ||
            norm === 'que anh' ||
            norm.includes('ptmn');
    }

    function validateClassCode(name, rawClass) {
        const cls = String(rawClass || '').replace(/\s+/g, '').trim().toUpperCase();
        if (!cls) return { ok: false, classCode: '', isTeacher: false, error: 'Vui lòng nhập mã lớp học!' };
        const isTeacher = isTeacherAccountName(name);
        if (isTeacher && cls === 'GV') return { ok: true, classCode: 'GV', isTeacher: true, error: '' };
        if (!isTeacher && ALLOWED_STUDENT_CLASSES.includes(cls)) return { ok: true, classCode: cls, isTeacher: false, error: '' };
        return { ok: false, classCode: cls, isTeacher: false, error: 'Mã lớp không đúng! Vui lòng kiểm tra và nhập đúng mã lớp Miss Nguyệt đã cấp.' };
    }

    function updateSidebarProfile(name, classCode, isTeacher) {
        sidebarProfileBox.style.display = 'flex';
        sidebarStudentName.textContent = name;
        if (sidebarStudentRole) {
            sidebarStudentRole.textContent = isTeacher ? 'Giáo viên • GV' : `Học viên • ${classCode}`;
        }
        profileAvatar.innerHTML = '<i class="fa-solid fa-user-graduate" style="font-size: 1rem;"></i>';
    }

    function checkStudentName() {
        const name = localStorage.getItem('studentName');
        const cls = localStorage.getItem('studentClass');
        const check = name ? validateClassCode(name, cls) : { ok: false };
        if (!name || !check.ok) {
            nameEntryOverlay.style.display = 'flex';
            nameEntryOverlay.style.opacity = '1';
            sidebarProfileBox.style.display = 'none';
        } else {
            nameEntryOverlay.style.display = 'none';
            updateSidebarProfile(name, check.classCode, check.isTeacher);
        }
    }

    startLearningBtn.addEventListener('click', () => {
        const name = studentNameInput.value.trim();
        if (!name) {
            nameInputError.style.display = 'block';
            studentNameInput.classList.add('shake');
            setTimeout(() => {
                studentNameInput.classList.remove('shake');
            }, 400);
            studentNameInput.focus();
            return;
        }
        nameInputError.style.display = 'none';

        const classCheck = validateClassCode(name, studentClassInput ? studentClassInput.value : '');
        if (!classCheck.ok) {
            if (classInputError) {
                classInputError.textContent = classCheck.error;
                classInputError.style.display = 'block';
            }
            if (studentClassInput) {
                studentClassInput.classList.add('shake');
                setTimeout(() => {
                    studentClassInput.classList.remove('shake');
                }, 400);
                studentClassInput.focus();
            }
            return;
        }

        localStorage.setItem('studentName', name);
        localStorage.setItem('studentClass', classCheck.classCode);
        try {
            sessionStorage.setItem('studentName', name);
            sessionStorage.setItem('studentClass', classCheck.classCode);
            if (!classCheck.isTeacher) {
                sessionStorage.removeItem('reading_part6_unlocked');
                sessionStorage.removeItem('reading_part7_unlocked');
            }
        } catch (_) {}
        updateLockStatusInSidebar();
        if (isPartLocked(6) && (activePart6Topic !== null || (partInfoView.classList.contains('active') && chapterView.classList.contains('active') === false))) {
            showHomeView();
        }
        if (window.FlowerGarden && typeof window.FlowerGarden.checkAccountChange === 'function') {
            window.FlowerGarden.checkAccountChange();
        }

        if (classInputError) classInputError.style.display = 'none';
        nameEntryOverlay.style.opacity = '0';
        setTimeout(() => {
            nameEntryOverlay.style.display = 'none';
        }, 500);

        updateSidebarProfile(name, classCheck.classCode, classCheck.isTeacher);
    });

    studentNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            if (studentClassInput && !studentClassInput.value.trim()) {
                studentClassInput.focus();
            } else {
                startLearningBtn.click();
            }
        }
    });

    studentNameInput.addEventListener('input', () => {
        if (studentNameInput.value.trim()) nameInputError.style.display = 'none';
    });

    if (studentClassInput) {
        studentClassInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                startLearningBtn.click();
            }
        });
        studentClassInput.addEventListener('input', () => {
            if (classInputError) classInputError.style.display = 'none';
        });
    }

    changeNameBtn.addEventListener('click', () => {
        const currentName = localStorage.getItem('studentName') || '';
        const currentClass = localStorage.getItem('studentClass') || '';
        studentNameInput.value = currentName;
        if (studentClassInput) studentClassInput.value = currentClass;
        nameInputError.style.display = 'none';
        if (classInputError) classInputError.style.display = 'none';
        nameEntryOverlay.style.display = 'flex';
        setTimeout(() => {
            nameEntryOverlay.style.opacity = '1';
        }, 10);
        studentNameInput.focus();
    });

    // --- Password Unlock Modal for Chapters 11, 12 and Tests ---
    const passwordModal = document.getElementById('passwordModal');
    const chapterPasswordInput = document.getElementById('chapterPasswordInput');
    const passwordError = document.getElementById('passwordError');
    const cancelUnlockBtn = document.getElementById('cancelUnlockBtn');
    const confirmUnlockBtn = document.getElementById('confirmUnlockBtn');
    
    const modalTitleEl = passwordModal.querySelector('h3');
    const modalMsgEl = passwordModal.querySelector('p');

    function showPasswordModal(title = "CHỦ ĐIỂM BỊ KHÓA", message = "Yêu cầu mật khẩu truy cập từ Miss Nguyệt để vào học.") {
        if (modalTitleEl) modalTitleEl.textContent = title;
        if (modalMsgEl) modalMsgEl.textContent = message;
        
        passwordModal.style.display = 'flex';
        setTimeout(() => {
            passwordModal.style.opacity = '1';
        }, 10);
        chapterPasswordInput.value = '';
        chapterPasswordInput.focus();
        passwordError.style.display = 'none';
    }

    function hidePasswordModal() {
        passwordModal.style.opacity = '0';
        setTimeout(() => {
            passwordModal.style.display = 'none';
        }, 300);
    }

    confirmUnlockBtn.addEventListener('click', () => {
        const pass = chapterPasswordInput.value.trim();
        if (pass === 'missnguyet2026') {
            if (pendingPartUnlock) {
                const { partNum, onUnlocked } = pendingPartUnlock;
                try { sessionStorage.setItem(`reading_part${partNum}_unlocked`, 'true'); } catch (_) {}
                pendingPartUnlock = null;
                hidePasswordModal();
                updateLockStatusInSidebar();
                if (typeof onUnlocked === 'function') onUnlocked();
            } else if (pendingChapterId) {
                localStorage.setItem(`chapter_${pendingChapterId}_unlocked`, 'true');
                hidePasswordModal();
                showChapterView(pendingChapterId);
                pendingChapterId = null;
            } else if (pendingTestId) {
                localStorage.setItem(`test_${pendingTestId}_unlocked`, 'true');
                hidePasswordModal();
                showTestView(pendingTestId);
                pendingTestId = null;
            }
            updateLockStatusInSidebar();
            if (window.FlowerGarden && typeof window.FlowerGarden.checkAccountChange === 'function') {
                window.FlowerGarden.checkAccountChange();
            }
        } else {
            passwordError.style.display = 'block';
            chapterPasswordInput.classList.add('shake');
            setTimeout(() => {
                chapterPasswordInput.classList.remove('shake');
            }, 400);
        }
    });

    chapterPasswordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            confirmUnlockBtn.click();
        }
    });

    cancelUnlockBtn.addEventListener('click', () => {
        hidePasswordModal();
        pendingChapterId = null;
        pendingTestId = null;
        pendingPartUnlock = null;
    });

    // Clear student name & class on reload to force re-entry (F5)
    localStorage.removeItem('studentName');
    localStorage.removeItem('studentClass');
    try {
        sessionStorage.removeItem('studentName');
        sessionStorage.removeItem('studentClass');
        sessionStorage.removeItem('reading_part6_unlocked');
        sessionStorage.removeItem('reading_part7_unlocked');
    } catch (_) {}

    // Run name checking, progress UI and sidebar locks on initialize
    checkStudentName();
    ReadingProgressManager.updateUI();
    updateLockStatusInSidebar();
});
