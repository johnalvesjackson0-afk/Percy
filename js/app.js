// Biblioteca do Acampamento Meio-Sangue - Lógica da Aplicação

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // State Initialization
    // ==========================================================================
    let state = {
        currentBookId: null,
        currentChapterNum: 1,
        assignedCabin: localStorage.getItem('demigod_cabin') || 'undetermined',
        unlockedAchievements: JSON.parse(localStorage.getItem('demigod_achievements')) || [],
        bookmarks: JSON.parse(localStorage.getItem('demigod_bookmarks')) || {},
        readingProgress: JSON.parse(localStorage.getItem('demigod_progress')) || {},
        readerSettings: JSON.parse(localStorage.getItem('demigod_reader_settings')) || {
            fontSize: 18,
            fontFamily: 'font-lora',
            theme: 'submundo'
        }
    };

    const ACHIEVEMENTS_CONFIG = {
        'primeiro-passo': { name: "Primeiro Passo", desc: "Escolheu ler um dos pergaminhos antigos.", icon: "📖" },
        'cabine-poseidon': { name: "Filho do Mar", desc: "O teste revelou que seu pai é Poseidon, deus das águas.", icon: "🌊" },
        'cabine-atena': { name: "Sabedoria Coruja", desc: "O teste revelou que sua mãe é Atena, deusa da estratégia.", icon: "🦉" },
        'cabine-zeus': { name: "Soberano dos Céus", desc: "O teste revelou que seu pai é Zeus, deus dos raios.", icon: "⚡" },
        'cabine-hades': { name: "Príncipe das Sombras", desc: "O teste revelou que seu pai é Hades, senhor do Submundo.", icon: "💀" },
        'leitor-avido': { name: "Leitor Focado", desc: "Terminou de ler um capítulo inteiro.", icon: "🥇" },
        'mestre-mitologia': { name: "Estudioso do Olimpo", desc: "Consultou os arquivos secretos no Glossário.", icon: "🏛️" },
        'personalizador': { name: "Foco Divino", desc: "Ajustou a tipografia ou o tema de leitura.", icon: "⚙️" }
    };

    // ==========================================================================
    // DOM Elements Cache
    // ==========================================================================
    const body = document.body;
    const bookshelfGrid = document.getElementById('bookshelf-grid');
    const shelfSection = document.getElementById('shelf-section');
    const readerSection = document.getElementById('reader-section');
    
    // Header elements
    const profileCabinName = document.getElementById('profile-cabin-name');
    const profileAvatar = document.getElementById('profile-avatar');
    const achievementBadge = document.getElementById('achievement-badge');
    
    // Reader elements
    const readerBookTitle = document.getElementById('reader-current-book-title');
    const readerChapterTitle = document.getElementById('reader-current-chapter-title');
    const readerContent = document.getElementById('reader-content');
    const readerViewport = document.getElementById('reader-viewport');
    const progressIndicator = document.getElementById('reader-progress-indicator');
    const readingPercentage = document.getElementById('reading-percentage');
    const fontValDisplay = document.getElementById('font-size-val');
    
    // Reader Buttons
    const btnReaderBack = document.getElementById('btn-reader-back');
    const btnPrevChapter = document.getElementById('btn-prev-chapter');
    const btnNextChapter = document.getElementById('btn-next-chapter');
    const btnReaderBookmark = document.getElementById('btn-reader-bookmark');
    const bookmarkIcon = document.getElementById('bookmark-icon');
    
    // Settings dropdown controls
    const btnCustomizer = document.getElementById('btn-customizer');
    const settingsDropdown = document.getElementById('settings-dropdown');
    const btnChapterDropdown = document.getElementById('btn-chapter-dropdown');
    const chapterListDropdown = document.getElementById('chapter-list-dropdown');
    
    const fontDecrease = document.getElementById('font-decrease');
    const fontIncrease = document.getElementById('font-increase');
    const fontFamilySelect = document.getElementById('font-family-select');
    
    // Modals
    const quizModal = document.getElementById('quiz-modal');
    const achievementsModal = document.getElementById('achievements-modal');
    const glossaryModal = document.getElementById('glossary-modal');
    
    // Modal buttons
    const btnHeroQuiz = document.getElementById('btn-hero-quiz');
    const demigodProfile = document.getElementById('demigod-profile');
    const btnOpenGlossary = document.getElementById('btn-open-glossary');
    const btnOpenAchievements = document.getElementById('btn-open-achievements');
    
    const btnCloseQuiz = document.getElementById('btn-close-quiz');
    const btnCloseAchievements = document.getElementById('btn-close-achievements');
    const btnCloseGlossary = document.getElementById('btn-close-glossary');
    
    // Glossary controls
    const glossarySearchInput = document.getElementById('glossary-search-input');
    const glossaryTermsList = document.getElementById('glossary-terms-list');
    const glossaryTermDetail = document.getElementById('glossary-term-detail');

    // ==========================================================================
    // UI Helpers & Setup
    // ==========================================================================
    
    function applyCabinTheme(cabin) {
        // Remove existing cabin classes
        body.classList.remove('cabin-poseidon', 'cabin-zeus', 'cabin-atena', 'cabin-hades', 'theme-undetermined');
        
        if (cabin === 'undetermined') {
            body.classList.add('theme-undetermined');
            profileCabinName.textContent = 'Indeterminado';
            profileAvatar.textContent = '?';
            profileAvatar.style.background = '';
        } else {
            body.classList.add(`cabin-${cabin}`);
            const capitalizedName = cabin.charAt(0).toUpperCase() + cabin.slice(1);
            profileCabinName.textContent = `Chalé de ${capitalizedName}`;
            
            // Customize avatar
            const avatarConfig = {
                poseidon: { icon: '🌊', bg: 'linear-gradient(135deg, #1dd1a1, #10ac84)' },
                zeus: { icon: '⚡', bg: 'linear-gradient(135deg, #4da6ff, #338df2)' },
                atena: { icon: '🦉', bg: 'linear-gradient(135deg, #f5cd79, #e1b12c)' },
                hades: { icon: '💀', bg: 'linear-gradient(135deg, #a55eea, #8854d0)' }
            };
            
            profileAvatar.textContent = avatarConfig[cabin].icon;
            profileAvatar.style.background = avatarConfig[cabin].bg;
        }
    }

    function initHeader() {
        applyCabinTheme(state.assignedCabin);
        achievementBadge.textContent = state.unlockedAchievements.length;
    }

    function unlockAchievement(id) {
        if (!state.unlockedAchievements.includes(id)) {
            state.unlockedAchievements.push(id);
            localStorage.setItem('demigod_achievements', JSON.stringify(state.unlockedAchievements));
            achievementBadge.textContent = state.unlockedAchievements.length;
            
            // Visual notification / toast
            showAchievementToast(id);
        }
    }

    function showAchievementToast(id) {
        const achievement = ACHIEVEMENTS_CONFIG[id];
        if (!achievement) return;
        
        const toast = document.createElement('div');
        toast.className = 'achievement-toast animate-slide-in';
        toast.innerHTML = `
            <div class="toast-icon">${achievement.icon}</div>
            <div class="toast-body">
                <span class="toast-title">Conquista Desbloqueada!</span>
                <span class="toast-name">${achievement.name}</span>
            </div>
        `;
        document.body.appendChild(toast);
        
        // Dynamic styling for toast
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--color-accent)',
            boxShadow: 'var(--shadow-lg), var(--shadow-gold)',
            padding: '16px 20px',
            borderRadius: 'var(--border-radius-md)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: '1000',
            animation: 'slide-up-reveal 0.35s ease',
            transition: 'opacity 0.5s ease'
        });
        
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    // Toggle dropdown wrapper helpers
    function closeAllDropdowns() {
        settingsDropdown.classList.remove('active');
        chapterListDropdown.classList.remove('active');
    }

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-wrapper')) {
            closeAllDropdowns();
        }
    });

    btnCustomizer.addEventListener('click', (e) => {
        e.stopPropagation();
        chapterListDropdown.classList.remove('active');
        settingsDropdown.classList.toggle('active');
    });

    btnChapterDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
        settingsDropdown.classList.remove('active');
        chapterListDropdown.classList.toggle('active');
    });

    // ==========================================================================
    // Bookshelf Management
    // ==========================================================================
    
    function renderBookshelf() {
        bookshelfGrid.innerHTML = '';
        BOOKS_DATABASE.forEach(book => {
            const progress = state.readingProgress[book.id] || 0;
            const progressText = progress > 0 ? `${progress}% lido` : 'Não iniciado';
            
            const card = document.createElement('div');
            card.className = 'book-card';
            card.innerHTML = `
                <div class="book-cover-container">
                    <div class="book-cover-art ${book.coverClass}">
                        <span class="book-cover-tag">Vol. ${book.volume}</span>
                        <h3 class="book-cover-title">${book.title}</h3>
                        <span class="book-cover-author">${book.author}</span>
                    </div>
                </div>
                <div class="book-info">
                    <h3 class="book-title">${book.title}</h3>
                    <p class="book-desc">${book.description}</p>
                    <div class="book-progress-box">
                        <div class="book-progress-bar-track">
                            <div class="book-progress-bar-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="book-progress-text">
                            <span>Progresso</span>
                            <span>${progressText}</span>
                        </div>
                    </div>
                    <button class="btn btn-secondary book-action-btn" data-book-id="${book.id}">
                        ${progress > 0 ? 'Continuar Leitura' : 'Ler Livro'}
                    </button>
                </div>
            `;
            bookshelfGrid.appendChild(card);
        });

        // Click events on bookshelf action buttons
        document.querySelectorAll('.book-action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const bookId = btn.getAttribute('data-book-id');
                openBookReader(bookId);
            });
        });
    }

    // ==========================================================================
    // E-Reader System
    // ==========================================================================

    function openBookReader(bookId) {
        const book = BOOKS_DATABASE.find(b => b.id === bookId);
        if (!book) return;

        state.currentBookId = bookId;
        
        // Restore bookmark or default to chapter 1
        const bookBookmark = state.bookmarks[bookId] || { chapter: 1, scrollPercent: 0 };
        state.currentChapterNum = bookBookmark.chapter;

        // Visual updates
        shelfSection.classList.remove('active-section');
        shelfSection.classList.add('hidden-section');
        readerSection.classList.remove('hidden-section');
        
        readerBookTitle.textContent = book.title;
        
        // Initialize settings in e-reader
        applyReaderSettings();
        renderChapterList(book);
        loadChapterContent(book, state.currentChapterNum, bookBookmark.scrollPercent);
        
        unlockAchievement('primeiro-passo');
    }

    function applyReaderSettings() {
        const settings = state.readerSettings;
        
        // Apply class to content wrapper for fonts
        readerContent.className = `reader-content-wrapper ${settings.fontFamily}`;
        fontFamilySelect.value = settings.fontFamily;
        
        // Apply Font Size
        readerContent.style.fontSize = `${settings.fontSize}px`;
        fontValDisplay.textContent = `${settings.fontSize}px`;
        
        // Apply Visual Theme to Reader
        const readerThemeClasses = ['reader-theme-olympo', 'reader-theme-biblioteca', 'reader-theme-submundo', 'reader-theme-bronze'];
        const readerContainer = document.querySelector('.reader-container');
        
        readerThemeClasses.forEach(c => readerContainer.classList.remove(c));
        readerContainer.classList.add(`reader-theme-${settings.theme}`);
        
        // Highlight active theme button in panel
        document.querySelectorAll('.theme-select-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-theme') === settings.theme);
        });
    }

    function saveReaderSettings() {
        localStorage.setItem('demigod_reader_settings', JSON.stringify(state.readerSettings));
        applyReaderSettings();
    }

    function renderChapterList(book) {
        chapterListDropdown.innerHTML = '';
        book.chapters.forEach(chap => {
            const btn = document.createElement('button');
            btn.textContent = chap.title;
            btn.className = chap.number === state.currentChapterNum ? 'active-chapter-item' : '';
            
            btn.addEventListener('click', () => {
                state.currentChapterNum = chap.number;
                loadChapterContent(book, chap.number, 0);
                closeAllDropdowns();
            });
            chapterListDropdown.appendChild(btn);
        });
    }

    // Inline Glossary Links logic: scans text and wraps glossary terms
    function enrichTextWithGlossaryLinks(htmlContent) {
        let enriched = htmlContent;
        GLOSSARY_DATABASE.forEach(item => {
            // Match terms precisely, ignoring casing, but preserving matching formatting
            // Use regex boundaries so we match words rather than substrings
            const normalizedTerm = item.term.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            
            // Create a regex to match terms (handling common Portuguese plurals and endings)
            // e.g. "Minotauro", "Contracorrente"
            // We search for exact matches in the text that are not inside HTML tags
            const escapedTerm = item.term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
            const translationEscaped = item.translation ? item.translation.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&') : '';
            
            let query = `\\b(${escapedTerm}|${escapedTerm}s`;
            if (item.translation) {
                query += `|${translationEscaped}`;
            }
            query += `)\\b`;
            
            const regex = new RegExp(query, 'gi');
            
            // To prevent replacing inside tags (e.g. classes or alt values), we do a cautious HTML parse/regex replacement
            // Splitting by HTML tags is a simple and extremely reliable way to ensure we only replace text contents
            const parts = enriched.split(/(<[^>]+>)/g);
            for (let i = 0; i < parts.length; i++) {
                if (parts[i] && !parts[i].startsWith('<')) {
                    // Check if matched term is present
                    parts[i] = parts[i].replace(regex, (match) => {
                        return `<span class="glossary-inline-link" data-term="${item.term}" style="border-bottom: 1px dotted var(--reader-accent, var(--color-accent)); cursor: help; font-weight: 500;">${match}</span>`;
                    });
                }
            }
            enriched = parts.join('');
        });
        return enriched;
    }

    function loadChapterContent(book, chapterNum, savedScrollPercent = 0) {
        const chapter = book.chapters.find(c => c.number === chapterNum);
        if (!chapter) return;

        state.currentChapterNum = chapterNum;
        readerChapterTitle.textContent = chapter.title;

        // Parse content and insert glossary interactions
        const enrichedHTML = enrichTextWithGlossaryLinks(chapter.content);
        readerContent.innerHTML = `<h2>${chapter.title}</h2>${enrichedHTML}`;
        
        // Scroll back to top initially or restore progress
        readerViewport.scrollTop = 0;
        
        // Setup glossary link click handlers
        document.querySelectorAll('.glossary-inline-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.stopPropagation();
                const termName = link.getAttribute('data-term');
                openGlossaryWithTerm(termName);
            });
        });

        // Toggle chapter navigation button visibility
        btnPrevChapter.style.display = chapterNum > 1 ? 'inline-flex' : 'none';
        btnNextChapter.style.display = chapterNum < book.chapters.length ? 'inline-flex' : 'none';
        
        // Wait for rendering to settle then position scroll if bookmarked
        setTimeout(() => {
            if (savedScrollPercent > 0) {
                const totalScrollableHeight = readerViewport.scrollHeight - readerViewport.clientHeight;
                readerViewport.scrollTop = totalScrollableHeight * (savedScrollPercent / 100);
            }
            updateReadingProgressUI();
        }, 100);

        // Update active check in chapter select menu
        renderChapterList(book);
        updateBookmarkUI();
    }

    function updateReadingProgressUI() {
        if (!state.currentBookId) return;

        const totalScrollableHeight = readerViewport.scrollHeight - readerViewport.clientHeight;
        const currentScroll = readerViewport.scrollTop;
        let percentage = 0;

        if (totalScrollableHeight > 0) {
            percentage = Math.round((currentScroll / totalScrollableHeight) * 100);
        }

        // Clip 0-100
        percentage = Math.max(0, Math.min(100, percentage));
        
        progressIndicator.style.width = `${percentage}%`;
        readingPercentage.textContent = `${percentage}% lido`;

        // Update progress in state
        const oldProgress = state.readingProgress[state.currentBookId] || 0;
        if (percentage > oldProgress) {
            state.readingProgress[state.currentBookId] = percentage;
            localStorage.setItem('demigod_progress', JSON.stringify(state.readingProgress));
            renderBookshelf(); // Update bookshelf visually
        }

        if (percentage === 100) {
            unlockAchievement('leitor-avido');
        }
    }

    // Scroll listener on reader content
    readerViewport.addEventListener('scroll', () => {
        updateReadingProgressUI();
        
        // Save live reading scroll offset coordinates in bookmark structure
        if (state.currentBookId) {
            const totalScrollableHeight = readerViewport.scrollHeight - readerViewport.clientHeight;
            const currentScroll = readerViewport.scrollTop;
            const percentage = totalScrollableHeight > 0 ? (currentScroll / totalScrollableHeight) * 100 : 0;
            
            state.bookmarks[state.currentBookId] = {
                chapter: state.currentChapterNum,
                scrollPercent: percentage
            };
            localStorage.setItem('demigod_bookmarks', JSON.stringify(state.bookmarks));
        }
    });

    function updateBookmarkUI() {
        if (!state.currentBookId) return;
        const bookBookmark = state.bookmarks[state.currentBookId];
        
        // If there's a bookmarked chapter matching the current screen, highlight bookmark icon
        const isCurrentChapterBookmarked = bookBookmark && bookBookmark.chapter === state.currentChapterNum;
        
        if (isCurrentChapterBookmarked) {
            bookmarkIcon.setAttribute('fill', 'currentColor');
        } else {
            bookmarkIcon.setAttribute('fill', 'none');
        }
    }

    btnReaderBookmark.addEventListener('click', () => {
        if (!state.currentBookId) return;
        
        const totalScrollableHeight = readerViewport.scrollHeight - readerViewport.clientHeight;
        const scrollPercent = totalScrollableHeight > 0 ? (readerViewport.scrollTop / totalScrollableHeight) * 100 : 0;
        
        // Save bookmark explicitly
        state.bookmarks[state.currentBookId] = {
            chapter: state.currentChapterNum,
            scrollPercent: scrollPercent
        };
        localStorage.setItem('demigod_bookmarks', JSON.stringify(state.bookmarks));
        updateBookmarkUI();
        
        // Alert user
        const bookmarkIndicatorDiv = document.createElement('div');
        bookmarkIndicatorDiv.textContent = 'Ponto de leitura salvo!';
        Object.assign(bookmarkIndicatorDiv.style, {
            position: 'absolute',
            top: '70px',
            right: '24px',
            backgroundColor: 'var(--color-accent)',
            color: '#000',
            padding: '6px 12px',
            borderRadius: '4px',
            fontSize: '0.8rem',
            fontWeight: '600',
            zIndex: '100',
            boxShadow: 'var(--shadow-sm)',
            opacity: '0.9',
            animation: 'slide-up-reveal var(--transition-fast)'
        });
        document.querySelector('.reader-container').appendChild(bookmarkIndicatorDiv);
        setTimeout(() => bookmarkIndicatorDiv.remove(), 2000);
    });

    btnReaderBack.addEventListener('click', () => {
        state.currentBookId = null;
        readerSection.classList.add('hidden-section');
        shelfSection.classList.remove('hidden-section');
        renderBookshelf();
    });

    btnPrevChapter.addEventListener('click', () => {
        if (state.currentChapterNum > 1 && state.currentBookId) {
            const book = BOOKS_DATABASE.find(b => b.id === state.currentBookId);
            loadChapterContent(book, state.currentChapterNum - 1, 0);
        }
    });

    btnNextChapter.addEventListener('click', () => {
        if (state.currentBookId) {
            const book = BOOKS_DATABASE.find(b => b.id === state.currentBookId);
            if (state.currentChapterNum < book.chapters.length) {
                loadChapterContent(book, state.currentChapterNum + 1, 0);
            }
        }
    });

    // Customizer options changes
    fontDecrease.addEventListener('click', () => {
        if (state.readerSettings.fontSize > 12) {
            state.readerSettings.fontSize -= 2;
            state.readerSettings.fontSize = Math.max(12, state.readerSettings.fontSize);
            saveReaderSettings();
            unlockAchievement('personalizador');
        }
    });

    fontIncrease.addEventListener('click', () => {
        if (state.readerSettings.fontSize < 36) {
            state.readerSettings.fontSize += 2;
            state.readerSettings.fontSize = Math.min(36, state.readerSettings.fontSize);
            saveReaderSettings();
            unlockAchievement('personalizador');
        }
    });

    fontFamilySelect.addEventListener('change', (e) => {
        state.readerSettings.fontFamily = e.target.value;
        saveReaderSettings();
        unlockAchievement('personalizador');
    });

    document.querySelectorAll('.theme-select-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.readerSettings.theme = btn.getAttribute('data-theme');
            saveReaderSettings();
            unlockAchievement('personalizador');
        });
    });

    // ==========================================================================
    // Interactive Cabin Quiz System
    // ==========================================================================

    const QUIZ_QUESTIONS = [
        {
            question: "Qual ambiente faz você se sentir mais energizado e conectado?",
            options: [
                { text: "A praia, sentindo o sal marinho e o rugido das ondas.", score: { poseidon: 3 } },
                { text: "Uma biblioteca silenciosa ou uma mesa com plantas de arquitetura.", score: { atena: 3 } },
                { text: "O topo de uma montanha sob um vento forte de tempestade.", score: { zeus: 3 } },
                { text: "Uma sala escura à noite, ouvindo música ou observando as estrelas.", score: { hades: 3 } }
            ]
        },
        {
            question: "Em uma batalha de vida ou morte, qual é a sua principal virtude?",
            options: [
                { text: "Lealdade absoluta aos meus amigos, não importa o custo.", score: { poseidon: 3 } },
                { text: "Planejamento estratégico e inteligência para antecipar o inimigo.", score: { atena: 3 } },
                { text: "Liderança natural para guiar os outros sob pressão extrema.", score: { zeus: 3 } },
                { text: "Independência total e resiliência diante do perigo.", score: { hades: 3 } }
            ]
        },
        {
            question: "Seja totalmente honesto. Qual é o seu maior defeito de personalidade?",
            options: [
                { text: "Agir por impulso e deixar que a raiva me domine facilmente.", score: { poseidon: 3 } },
                { text: "Sentimento de superioridade intelectual ou orgulho (húbris).", score: { atena: 3 } },
                { text: "Necessidade neurótica de controle e medo de parecer fraco.", score: { zeus: 3 } },
                { text: "Guardar ressentimentos por muito tempo e me isolar das pessoas.", score: { hades: 3 } }
            ]
        },
        {
            question: "Se você pudesse escolher uma arma mágica, qual seria?",
            options: [
                { text: "Um Tridente lendário capaz de conjurar furacões e maremotos.", score: { poseidon: 3 } },
                { text: "Um escudo estratégico que intimida oponentes e uma adaga de bronze.", score: { atena: 3 } },
                { text: "O Raio Mestre que descarrega explosões colossais de eletricidade.", score: { zeus: 3 } },
                { text: "Um elmo que confere invisibilidade ou uma espada de Ferro Estígio.", score: { hades: 3 } }
            ]
        },
        {
            question: "Que criatura mitológica você escolheria como fiel companheiro de aventuras?",
            options: [
                { text: "Um Hipocampo brincalhão ou um Pégaso voador leal.", score: { poseidon: 3 } },
                { text: "Uma coruja atenta capaz de me alertar de perigos escondidos.", score: { atena: 3 } },
                { text: "Uma Águia de Ouro imperial com visão incomparável.", score: { zeus: 3 } },
                { text: "Um Cão Infernal gigantesco e protetor como a Sra. O'Leary.", score: { hades: 3 } }
            ]
        }
    ];

    let quizState = {
        currentQuestionIdx: 0,
        scores: { poseidon: 0, atena: 0, zeus: 0, hades: 0 }
    };

    function startQuiz() {
        quizState.currentQuestionIdx = 0;
        quizState.scores = { poseidon: 0, atena: 0, zeus: 0, hades: 0 };
        quizModal.classList.add('active');
        renderQuizQuestion();
    }

    function renderQuizQuestion() {
        const container = document.getElementById('quiz-flow-container');
        const totalQ = QUIZ_QUESTIONS.length;
        const currentQIdx = quizState.currentQuestionIdx;
        const percentage = Math.round((currentQIdx / totalQ) * 100);

        if (currentQIdx >= totalQ) {
            evaluateQuizResults();
            return;
        }

        const q = QUIZ_QUESTIONS[currentQIdx];
        
        container.innerHTML = `
            <div class="quiz-progress">
                <div class="quiz-progress-bar" style="width: ${percentage}%"></div>
            </div>
            <div class="quiz-question-num">Pergunta ${currentQIdx + 1} de ${totalQ}</div>
            <h3 class="quiz-question">${q.question}</h3>
            <div class="quiz-options">
                ${q.options.map((opt, idx) => `
                    <button class="quiz-option-btn" data-opt-idx="${idx}">
                        ${opt.text}
                    </button>
                `).join('')}
            </div>
        `;

        // Add event listeners on options
        document.querySelectorAll('.quiz-option-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const optIdx = parseInt(btn.getAttribute('data-opt-idx'));
                const selectedOpt = q.options[optIdx];
                
                // Add scores
                for (const god in selectedOpt.score) {
                    quizState.scores[god] += selectedOpt.score[god];
                }

                quizState.currentQuestionIdx++;
                renderQuizQuestion();
            });
        });
    }

    function evaluateQuizResults() {
        const scores = quizState.scores;
        let highestGod = 'undetermined';
        let highestScore = -1;

        for (const god in scores) {
            if (scores[god] > highestScore) {
                highestScore = scores[god];
                highestGod = god;
            }
        }

        // Save cabin result
        state.assignedCabin = highestGod;
        localStorage.setItem('demigod_cabin', highestGod);
        applyCabinTheme(highestGod);

        // Unlock cabin achievement
        unlockAchievement(`cabine-${highestGod}`);

        const cabinDetails = {
            poseidon: {
                title: "Filho de Poseidon (Chalé 3)",
                desc: "Você é leal, flexível como a água e esconde uma fúria tempestuosa. O mar conspira ao seu favor, e você tem o controle natural das marés e das criaturas marinhas.",
                waveColor: "#1dd1a1"
            },
            atena: {
                title: "Filho de Atena (Chalé 6)",
                desc: "Sua mente é um tabuleiro de xadrez estratégico. Você valoriza os livros, o planejamento lógico e a arquitetura. Sua maior força reside na inteligência e nas ideias geniais.",
                waveColor: "#f5cd79"
            },
            zeus: {
                title: "Filho de Zeus (Chalé 1)",
                desc: "Liderança nata corre em suas veias. Você é nobre, obstinado e se recusa a se submeter a outros. Comandar os céus, tempestades e eletricidade é o seu destino.",
                waveColor: "#4da6ff"
            },
            hades: {
                title: "Filho de Hades (Chalé 13)",
                desc: "Você caminha entre as sombras e preza pela sua independência. Silencioso, perspicaz e misterioso, você carrega a autoridade do Submundo, das riquezas da terra e das almas esquecidas.",
                waveColor: "#a55eea"
            }
        };

        const result = cabinDetails[highestGod];
        const container = document.getElementById('quiz-flow-container');
        
        container.innerHTML = `
            <div class="quiz-result">
                <svg class="result-greek-wave animate-float" viewBox="0 0 100 100" style="color: ${result.waveColor}">
                    <path d="M 50,15 L 50,85 M 35,30 C 35,60 65,60 65,30 M 20,40 C 20,70 80,70 80,40 M 35,30 L 30,25 M 65,30 L 70,25" 
                          stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none" />
                </svg>
                <div class="quiz-question-num" style="color: ${result.waveColor}">Reivindicado!</div>
                <h2 class="quiz-result-title">${result.title}</h2>
                <p class="quiz-result-desc">${result.desc}</p>
                <button class="btn btn-primary animate-pulse" id="btn-quiz-finish">Entrar no Chalé</button>
            </div>
        `;

        document.getElementById('btn-quiz-finish').addEventListener('click', () => {
            quizModal.classList.remove('active');
        });
    }

    btnHeroQuiz.addEventListener('click', startQuiz);
    demigodProfile.addEventListener('click', startQuiz);
    btnCloseQuiz.addEventListener('click', () => quizModal.classList.remove('active'));

    // ==========================================================================
    // Achievements Modal Manager
    // ==========================================================================

    function renderAchievements() {
        const container = document.getElementById('achievements-container');
        container.innerHTML = '';

        for (const key in ACHIEVEMENTS_CONFIG) {
            const ach = ACHIEVEMENTS_CONFIG[key];
            const isUnlocked = state.unlockedAchievements.includes(key);
            
            const card = document.createElement('div');
            card.className = `achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`;
            card.innerHTML = `
                <div class="achievement-icon">${isUnlocked ? ach.icon : '🔒'}</div>
                <div class="achievement-info">
                    <span class="achievement-name">${ach.name}</span>
                    <span class="achievement-desc">${isUnlocked ? ach.desc : 'Requisitos ocultos...'}</span>
                </div>
            `;
            container.appendChild(card);
        }
    }

    btnOpenAchievements.addEventListener('click', () => {
        renderAchievements();
        achievementsModal.classList.add('active');
    });

    btnCloseAchievements.addEventListener('click', () => {
        achievementsModal.classList.remove('active');
    });

    // ==========================================================================
    // Mythology Glossary System
    // ==========================================================================

    function renderGlossaryTerms(searchTerm = '') {
        glossaryTermsList.innerHTML = '';
        const lowerSearch = searchTerm.toLowerCase().trim();

        const filtered = GLOSSARY_DATABASE.filter(item => {
            return item.term.toLowerCase().includes(lowerSearch) || 
                   (item.translation && item.translation.toLowerCase().includes(lowerSearch)) ||
                   item.category.toLowerCase().includes(lowerSearch);
        });

        if (filtered.length === 0) {
            glossaryTermsList.innerHTML = '<div class="glossary-empty-text">Nenhum mito encontrado.</div>';
            return;
        }

        filtered.forEach((item, idx) => {
            const btn = document.createElement('button');
            btn.className = 'glossary-term-item';
            btn.innerHTML = `<span>${item.term}</span>`;
            
            btn.addEventListener('click', () => {
                // Remove active classes
                document.querySelectorAll('.glossary-term-item').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                showGlossaryDetail(item);
            });

            // Set first element active as default initially if no other clicked
            if (idx === 0 && !searchTerm) {
                // Wait briefly
            }

            glossaryTermsList.appendChild(btn);
        });
    }

    function showGlossaryDetail(item) {
        glossaryTermDetail.innerHTML = `
            <h3 class="glossary-detail-title">${item.term}</h3>
            ${item.translation ? `<div style="font-size:0.9rem; color:var(--text-muted); margin-top:-4px; margin-bottom:8px;">Inglês: ${item.translation}</div>` : ''}
            <span class="glossary-detail-category">${item.category}</span>
            <p class="glossary-detail-desc">${item.description}</p>
        `;
        unlockAchievement('mestre-mitologia');
    }

    function openGlossaryWithTerm(termName) {
        glossaryModal.classList.add('active');
        renderGlossaryTerms();
        
        // Find term in DB
        const item = GLOSSARY_DATABASE.find(g => g.term.toLowerCase() === termName.toLowerCase());
        if (item) {
            // Wait for list items to render, then select it
            setTimeout(() => {
                const buttons = document.querySelectorAll('.glossary-term-item');
                buttons.forEach(btn => {
                    if (btn.textContent.trim().toLowerCase() === termName.toLowerCase()) {
                        btn.click();
                        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                });
            }, 50);
        }
    }

    glossarySearchInput.addEventListener('input', (e) => {
        renderGlossaryTerms(e.target.value);
    });

    btnOpenGlossary.addEventListener('click', () => {
        glossaryModal.classList.add('active');
        glossarySearchInput.value = '';
        renderGlossaryTerms();
        
        // Show first item details as default
        if (GLOSSARY_DATABASE.length > 0) {
            showGlossaryDetail(GLOSSARY_DATABASE[0]);
            setTimeout(() => {
                const firstBtn = glossaryTermsList.querySelector('.glossary-term-item');
                if (firstBtn) firstBtn.classList.add('active');
            }, 10);
        }
    });

    btnCloseGlossary.addEventListener('click', () => {
        glossaryModal.classList.remove('active');
    });

    // Close overlays if clicking outside modal cards
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // ==========================================================================
    // App Bootstrap
    // ==========================================================================
    initHeader();
    renderBookshelf();
});
