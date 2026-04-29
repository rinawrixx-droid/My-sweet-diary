// ✨ ВДОХНОВЛЯЮЩИЕ ФРАЗЫ
const inspiringPhrases = [
    "Ты не обязана быть идеальной, чтобы быть любимой 💗",
    "Сегодня маленький шаг — уже победа",
    "Пусть сегодня будет день нежных шагов 🌸",
    "Ты молодец, даже если устала 💖",
    "Смотри на себя с добротой 🤍",
    "Ты уже делаешь всё, что нужно, просто начав",
    "Здесь нет ошибок, только уроки 🦋",
    "Твоя забота о себе — это не эгоизм 💕"
];

// Сообщения помощника
const helperMessages = [
    "Я горжусь тобой 💕",
    "Ты сегодня старалась, да?",
    "Ты молодец, даже если устала",
    "Я верю в тебя 💖",
    "Ты заслуживаешь отдыха",
    "Спасибо, что ты есть ✨",
    "Ты делаешь отличную работу!"
];

// Реплики при выполнении целей
const completionMessages = [
    "Ты умничка! 🎀",
    "Так держать! ✨",
    "Это было потрясающе! 💖",
    "Я горжусь тобой! 🌟",
    "Ты просто молодец! 💕"
];

let goalCount = 1;
let entryCount = 0;
let heartsCount = 0;
let starsCount = 0;
let currentMood = 'normal';
let streakDays = 0;

// 1. Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    showRandomThought();
    initializeRewards();
    applyTheme(localStorage.getItem('theme') || 'pink');
    applyFont(localStorage.getItem('font') || 'default');
});

// Показать случайную мысль на splash screen
function showRandomThought() {
    const thought = inspiringPhrases[Math.floor(Math.random() * inspiringPhrases.length)];
    const element = document.getElementById('splash-thought');
    if (element) {
        element.textContent = thought;
        element.style.animation = 'fadeIn 2s forwards 2.5s';
    }
}

// 2. Вход в приложение
function enterApp() {
    const splash = document.getElementById('splash-screen');
    const app = document.getElementById('main-app');

    splash.style.opacity = '0';

    setTimeout(() => {
        splash.classList.add('hidden');
        app.classList.remove('hidden');
        
        // Инициализируем элементы сцены
        initializeScene();
        
        // Показываем приветственное сообщение
        updateHelperMessage('greeting');
        checkSecretUnlock();
        loadData();
        animateHelper();
    }, 1000);
}

// Инициализация сцены и речевого пузыря
function initializeScene() {
    const speechBubble = document.getElementById('rabbit-speech');
    if (speechBubble) {
        // Инициализируем речевой пузырь
        speechBubble.style.opacity = '0';
        showRabbitSpeech('Ты пришла! 💖', 4000);
    }
}

// Загрузка данных из localStorage
function loadData() {
    const goals = JSON.parse(localStorage.getItem('goals')) || [];
    const entries = JSON.parse(localStorage.getItem('entries')) || [];

    goals.forEach(goal => {
        createGoalElement(goal.id, goal.text, goal.completed);
        if (goal.id > goalCount) goalCount = goal.id;
    });

    entries.forEach(entry => {
        createEntryElement(entry.id, entry.date, entry.text);
        if (entry.id > entryCount) entryCount = entry.id;
    });

    loadMemories();
}

// Сохранение целей
function saveGoals() {
    const goals = [];
    document.querySelectorAll('.goal-card').forEach(card => {
        const id = parseInt(card.id.split('-')[1]);
        const text = card.querySelector('.goal-text').textContent;
        const completed = card.classList.contains('completed');
        goals.push({ id, text, completed });
    });
    localStorage.setItem('goals', JSON.stringify(goals));
}

// Сохранение записей
function saveEntries() {
    const entries = [];
    document.querySelectorAll('.entry-card').forEach(card => {
        const id = parseInt(card.id.split('-')[1]);
        const date = card.querySelector('.entry-date').textContent;
        const text = card.querySelector('.entry-text').textContent;
        entries.push({ id, date, text });
    });
    localStorage.setItem('entries', JSON.stringify(entries));
}

// 2. Переключение страниц
function showPage(pageId, event) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`page-${pageId}`).classList.add('active');
    if (event && event.target) {
        event.target.classList.add('active');
    }
}

// 3. Добавление новой цели
function addNewGoal() {
    const input = document.getElementById('goal-input');
    const text = input.value.trim();

    if (text === "") {
        alert("Ой, солнышко, напиши хоть что-нибудь! 💖");
        return;
    }

    goalCount++;
    createGoalElement(goalCount, text, false);
    saveGoals();
    
    // Маленькая награда за добавление цели
    addReward('star', 1);
    
    input.value = ""; // Очистить ввод
}

// 4. Функция принятия предложения (из меню справа)
function adoptGoal(text) {
    goalCount++;
    createGoalElement(goalCount, text, false);
    saveGoals();
}

// 5. Помощник для создания HTML-кода карточки цели
function createGoalElement(id, text, completed = false) {
    const list = document.getElementById('goal-list');

    const newCard = document.createElement('div');
    newCard.className = 'goal-card';
    newCard.id = `goal-${id}`;
    if (completed) newCard.classList.add('completed');
    // Анимация появления новой карточки
    newCard.style.animation = 'fadeIn 0.5s ease-out';

    newCard.innerHTML = `
        <div class="goal-text">${text}</div>
        <div class="actions">
            <button class="btn-check" onclick="completeGoal(${id})">🎀</button>
            <button class="btn-delete" onclick="deleteGoal(${id})">🪄</button>
        </div>
    `;

    // Добавляем в начало списка
    list.prepend(newCard);
}

// 6. ✨ ВЫПОЛНЕНИЕ ЦЕЛИ (С конфетти!)
function completeGoal(id) {
    const goal = document.getElementById(`goal-${id}`);
    const wasCompleted = goal.classList.contains('completed');
    
    goal.classList.toggle('completed');
    saveGoals();

    // Если ОТМЕТИЛИ как выполненную — пускаем конфетти!
    if (goal.classList.contains('completed') && !wasCompleted) {
        // Конфетти!
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ffb6c1', '#e0f2fe', '#fff']
        });
        
        // Награды
        addReward('heart', 1);
        addReward('star', 2);
        
        // Помощник реагирует
        const msgIndex = Math.floor(Math.random() * completionMessages.length);
        document.getElementById('helper-message').textContent = completionMessages[msgIndex];
        animateHelper();
        
        // Проверяем, разблокирована ли секретная вкладка
        checkSecretUnlock();
    }
}

// 7. Удаление цели (Улетает)
function deleteGoal(id) {
    const goal = document.getElementById(`goal-${id}`);

    // Милая анимация исчезновения
    goal.style.transform = 'scale(0.8) rotate(10deg)';
    goal.style.opacity = '0';

    setTimeout(() => {
        goal.remove();
        saveGoals();
    }, 300);
}

// 8. Добавление новой записи
function addNewEntry() {
    const textarea = document.getElementById('entry-text');
    const text = textarea.value.trim();

    if (text === "") {
        alert("Расскажи хоть что-нибудь о своём дне! 💖");
        return;
    }

    const now = new Date();
    const date = now.toLocaleDateString('ru-RU') + ' ' + now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });

    entryCount++;
    createEntryElement(entryCount, date, text);
    saveEntries();
    
    // Награды за запись
    addReward('heart', 1);
    addReward('star', 1);
    
    // Помощник реагирует
    updateHelperMessage('greeting');
    animateHelper();
    
    // Проверяем, разблокирована ли секретная вкладка
    checkSecretUnlock();
    
    textarea.value = ""; // Очистить ввод
}

// 9. Помощник для создания HTML-кода карточки записи
function createEntryElement(id, date, text) {
    const list = document.getElementById('entry-list');

    const newCard = document.createElement('div');
    newCard.className = 'entry-card';
    newCard.id = `entry-${id}`;
    newCard.style.animation = 'fadeIn 0.5s ease-out';

    newCard.innerHTML = `
        <div class="entry-date">${date}</div>
        <div class="entry-text">${text}</div>
    `;

    // Добавляем в начало списка
    list.prepend(newCard);
}

// 10. Загрузка воспоминаний (прошлые записи)
function loadMemories() {
    const entries = JSON.parse(localStorage.getItem('entries')) || [];
    const list = document.getElementById('memory-list');
    list.innerHTML = '';

    entries.slice(-10).reverse().forEach(entry => { // Показываем последние 10
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.onclick = () => showPage('entries'); // Переход к записям

        card.innerHTML = `
            <div class="memory-date">${entry.date}</div>
            <div class="memory-preview">${entry.text.substring(0, 50)}...</div>
        `;
        list.appendChild(card);
    });
}

// ========== НОВЫЕ ФУНКЦИИ ==========

// Инициализация наград
function initializeRewards() {
    const hearts = localStorage.getItem('hearts') || 0;
    const stars = localStorage.getItem('stars') || 0;
    heartsCount = parseInt(hearts);
    starsCount = parseInt(stars);
    updateRewardsDisplay();
}

// Обновление отображения наград
function updateRewardsDisplay() {
    document.getElementById('heart-count').textContent = heartsCount;
    document.getElementById('star-count').textContent = starsCount;
    localStorage.setItem('hearts', heartsCount);
    localStorage.setItem('stars', starsCount);
}

// Добавить награду
function addReward(type, amount = 1) {
    if (type === 'heart') {
        heartsCount += amount;
    } else if (type === 'star') {
        starsCount += amount;
    }
    updateRewardsDisplay();
    animateReward(type);
}

// Анимация награды
function animateReward(type) {
    const element = type === 'heart' ? 
        document.querySelector('[id="heart-count"]').parentElement :
        document.querySelector('[id="star-count"]').parentElement;
    
    element.style.animation = 'none';
    setTimeout(() => {
        element.style.animation = 'pulse 0.5s ease-out';
    }, 10);
}

// ========== НАСТРОЕНИЕ ==========

function setMood(mood) {
    currentMood = mood;
    const moodBtn = document.querySelector(`[data-mood="${mood}"]`);
    
    // Убираем активный класс со всех кнопок (обновлено для новой структуры)
    document.querySelectorAll('.mood-btn-small').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Добавляем активный класс
    moodBtn.classList.add('active');
    
    // Анимация кнопки
    moodBtn.style.animation = 'bounce 0.6s ease-out';
    
    // Изменяем фон в зависимости от настроения
    changeMoodBackground(mood);
    
    // Помощник реагирует с речевым пузырем
    updateHelperMessage(mood);
    
    // Добавляем звезду за логирование настроения
    addReward('star', 1);
    
    localStorage.setItem('currentMood', mood);
}

// Изменить фон в зависимости от настроения
function changeMoodBackground(mood) {
    const body = document.body;
    
    // Убираем все mood классы
    body.classList.remove('mood-happy', 'mood-normal', 'mood-sad', 'mood-angry');
    body.classList.add(`mood-${mood}`);
}

// ========== ПОМОЩНИК ==========

// Функция для показа речевого пузыря кролика
function showRabbitSpeech(text, duration = 3000) {
    const speechBubble = document.getElementById('rabbit-speech');
    const speechText = document.getElementById('speech-text');
    
    if (!speechBubble) return;
    
    speechText.textContent = text;
    speechBubble.classList.remove('hide');
    speechBubble.style.opacity = '1';
    
    // Автоматически скрываем пузырь через указанное время
    setTimeout(() => {
        if (speechBubble.style.opacity !== '0') {
            speechBubble.classList.add('hide');
            setTimeout(() => {
                speechBubble.style.opacity = '0';
            }, 300);
        }
    }, duration);
}

// Обновить сообщение помощника
function updateHelperMessage(type) {
    const helperMsg = document.getElementById('helper-message');
    const avatar = document.querySelector('.helper-avatar');
    let message = '';
    let rabbitReaction = '';
    
    switch(type) {
        case 'greeting':
            message = 'Привет, дорогая! 💖';
            rabbitReaction = 'Ты пришла! 💖';
            avatar.classList.add('react-happy');
            setTimeout(() => avatar.classList.remove('react-happy'), 600);
            break;
        case 'happy':
            message = 'Ты сияешь! 💫';
            rabbitReaction = 'Как чудесно! ✨';
            avatar.classList.add('react-celebrate');
            setTimeout(() => avatar.classList.remove('react-celebrate'), 800);
            break;
        case 'normal':
            message = 'Одна из тех дней 💕';
            rabbitReaction = 'И это хорошо! 🌸';
            avatar.classList.add('react-happy');
            setTimeout(() => avatar.classList.remove('react-happy'), 600);
            break;
        case 'sad':
            message = 'Я с тобой рядом 💙';
            rabbitReaction = 'Я с тобой…';
            avatar.classList.add('react-sad');
            break;
        case 'angry':
            message = 'Твои чувства важны 💗';
            rabbitReaction = 'Ты сильная! 💪';
            avatar.classList.add('react-happy');
            setTimeout(() => avatar.classList.remove('react-happy'), 600);
            break;
        default:
            message = helperMessages[Math.floor(Math.random() * helperMessages.length)];
            avatar.classList.add('react-happy');
            setTimeout(() => avatar.classList.remove('react-happy'), 600);
    }
    
    // Обновляем боковую панель сообщение
    helperMsg.style.opacity = '0';
    setTimeout(() => {
        helperMsg.textContent = message;
        helperMsg.style.opacity = '1';
    }, 300);
    
    // Показываем речевой пузырь кролика
    if (rabbitReaction) {
        showRabbitSpeech(rabbitReaction, 3000);
    }
}

// Анимация помощника
function animateHelper() {
    const avatar = document.querySelector('.helper-avatar');
    
    // Убираем все классы анимации
    avatar.classList.remove('react-happy', 'react-celebrate', 'react-sad', 'happy', 'celebrate', 'sad');
    
    // Добавляем случайную позитивную реакцию
    const reactions = ['react-happy', 'react-celebrate'];
    const reaction = reactions[Math.floor(Math.random() * reactions.length)];
    
    avatar.classList.add(reaction);
    
    // Убираем класс после анимации
    setTimeout(() => {
        avatar.classList.remove(reaction);
    }, 800);
}

// Погладить кролика
function petRabbit() {
    const avatar = document.querySelector('.helper-avatar');
    const speechBubble = document.getElementById('rabbit-speech');
    const speechText = document.getElementById('speech-text');
    
    // Убираем предыдущие классы анимации
    avatar.classList.remove('react-happy', 'react-celebrate', 'react-sad', 'react-pet', 'happy', 'celebrate', 'sad');
    
    // Запускаем анимацию "pet"
    avatar.classList.add('react-pet');
    
    // Показываем речевой пузырь С реакцией
    const reactions = [
        'Я рядом 💕',
        'Спасибо! 🐰',
        'Мне приятно! ✨',
        'Ты добрая 💖',
        'Ещё! 🌸'
    ];
    
    const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
    
    showRabbitSpeech(randomReaction, 3000);
    
    // Убираем класс после анимации
    setTimeout(() => {
        avatar.classList.remove('react-pet');
    }, 400);
    
    // Даем награду за ласку
    addReward('heart', 1);
}

// ========== ТЁМЫ ==========

function changeTheme(theme) {
    document.body.className = '';
    document.body.classList.add(`theme-${theme}`);
    localStorage.setItem('theme', theme);
    animateHelper();
    updateHelperMessage('greeting');
}

function applyTheme(theme) {
    document.body.className = '';
    document.body.classList.add(`theme-${theme}`);
}

// ========== ШРИФТЫ ==========

function changeFont(font) {
    const body = document.body;
    body.classList.remove('font-default', 'font-cute', 'font-elegant');
    body.classList.add(`font-${font}`);
    localStorage.setItem('font', font);
}

function applyFont(font) {
    const body = document.body;
    body.classList.add(`font-${font}`);
}

// ========== OVERLAY FUNKTIONEN ==========

// Показать overlay поддержки
function showSupportOverlay() {
    const overlay = document.getElementById('support-overlay');
    overlay.classList.remove('hidden');
    overlay.style.animation = 'fadeIn 0.5s ease-out';
    updateHelperMessage('sad');
}

// Закрыть overlay поддержки
function closeSupportOverlay() {
    const overlay = document.getElementById('support-overlay');
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.style.opacity = '1';
    }, 300);
}

// Отправить записку поддержки
function submitSupportNote() {
    const textarea = document.getElementById('support-text');
    const text = textarea.value.trim();
    
    if (text === "") {
        alert("Расскажи мне, что ты чувствуешь 💖");
        return;
    }
    
    // Сохраняем в localStorage
    const supportNotes = JSON.parse(localStorage.getItem('supportNotes')) || [];
    supportNotes.push({
        date: new Date().toLocaleString('ru-RU'),
        text: text
    });
    localStorage.setItem('supportNotes', JSON.stringify(supportNotes));
    
    // Благодарим пользователя
    alert('Спасибо, что поделилась. Я слушаю тебя. Ты не одна. 💕');
    addReward('heart', 2);
    textarea.value = '';
    closeSupportOverlay();
}

// Открыть форму письма
function openLetterForm() {
    const overlay = document.getElementById('letter-overlay');
    overlay.classList.remove('hidden');
    overlay.style.animation = 'fadeIn 0.5s ease-out';
}

// Закрыть форму письма
function closeLetterForm() {
    const overlay = document.getElementById('letter-overlay');
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.style.opacity = '1';
    }, 300);
}

// Сохранить письмо в будущее
function saveFutureLetter() {
    const textarea = document.getElementById('future-letter-text');
    const delay = parseInt(document.getElementById('future-letter-delay').value);
    const text = textarea.value.trim();
    
    if (text === "") {
        alert("Напиши что-нибудь себе! 💌");
        return;
    }
    
    // Рассчитываем дату открытия
    const now = new Date();
    const openDate = new Date(now.getTime() + delay * 24 * 60 * 60 * 1000);
    
    // Сохраняем письмо
    const letters = JSON.parse(localStorage.getItem('futureLetters')) || [];
    letters.push({
        date: openDate.toISOString(),
        text: text,
        created: now.toLocaleString('ru-RU')
    });
    localStorage.setItem('futureLetters', JSON.stringify(letters));
    
    alert(`Я сохранила твоё письмо! Оно откроется ${openDate.toLocaleDateString('ru-RU')} 💌`);
    addReward('heart', 3);
    textarea.value = '';
    closeLetterForm();
}

// ========== РИТУАЛЫ ==========

function startRitual(ritual) {
    const overlay = document.getElementById('ritual-overlay');
    const card = document.getElementById('ritual-card');
    
    let content = '';
    
    switch(ritual) {
        case 'coffee':
            content = `
                <h3>☕ Кофе-брейк</h3>
                <p>Время для себя. Релаксирующий режим.</p>
                <div class="ritual-timer">
                    <div id="timer-display">5:00</div>
                    <button onclick="startTimer(300)">Начать таймер</button>
                </div>
                <p style="margin-top: 20px; font-size: 14px; color: #999;">Насладись моментом ☕✨</p>
            `;
            break;
        case 'water':
            content = `
                <h3>🌱 Полив цветов</h3>
                <p>Забота о растениях — забота о себе.</p>
                <div class="ritual-animation">
                    <div class="flower" style="font-size: 80px;">🌻</div>
                    <div id="water-drop" style="position: relative; top: -60px; animation: waterFall 1s infinite;">💧</div>
                </div>
                <button onclick="completeRitual('water')">Готово! 🌸</button>
            `;
            break;
        case 'stretch':
            content = `
                <h3>🧘 Разминка</h3>
                <p>Твоему телу нужно движение.</p>
                <div style="font-size: 60px; margin: 30px 0;">🧘‍♀️</div>
                <p>✨ Потяни руки вверх<br>✨ Наклонись вперёд<br>✨ Сделай несколько вдохов</p>
                <button onclick="completeRitual('stretch')">Готово! ✨</button>
            `;
            break;
    }
    
    card.innerHTML = content;
    overlay.classList.remove('hidden');
    overlay.style.animation = 'fadeIn 0.5s ease-out';
    updateHelperMessage('greeting');
}

// Завершить ритуал
function completeRitual(ritual) {
    const overlay = document.getElementById('ritual-overlay');
    overlay.style.opacity = '0';
    
    setTimeout(() => {
        overlay.classList.add('hidden');
        overlay.style.opacity = '1';
    }, 300);
    
    // Награда за ритуал
    addReward('heart', 1);
    addReward('star', 2);
    
    // Показываем сообщение
    updateHelperMessage('greeting');
    animateHelper();
    
    const messages = [
        'Замечательно! Ты заботишься о себе! 💕',
        'Ты лучшая! Продолжай в том же духе! ✨',
        'Видишь? Ты можешь всё! 🌸'
    ];
    
    setTimeout(() => {
        alert(messages[Math.floor(Math.random() * messages.length)]);
    }, 300);
}

// Таймер
let timerInterval;
function startTimer(seconds) {
    let remaining = seconds;
    const display = document.getElementById('timer-display');
    const btn = display.parentElement.querySelector('button');
    btn.disabled = true;
    
    timerInterval = setInterval(() => {
        remaining--;
        const mins = Math.floor(remaining / 60);
        const secs = remaining % 60;
        display.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
        
        if (remaining <= 0) {
            clearInterval(timerInterval);
            alert('Поздравляю! Ты позаботилась о себе! 💖');
            btn.disabled = false;
        }
    }, 1000);
}

// ========== СЕКРЕТНАЯ ВКЛАДКА ==========

function checkSecretUnlock() {
    const entries = JSON.parse(localStorage.getItem('entries')) || [];
    const goals = JSON.parse(localStorage.getItem('goals')) || [];
    
    const totalActions = entries.length + goals.filter(g => g.completed).length;
    
    if (totalActions >= 5) {
        unlockSecretTab();
    }
}

function unlockSecretTab() {
    const container = document.getElementById('secret-tab-container');
    
    if (container.querySelector('.tab-btn[data-secret]')) return; // Уже разблокирована
    
    const secretBtn = document.createElement('button');
    secretBtn.className = 'tab-btn';
    secretBtn.dataset.secret = 'true';
    secretBtn.textContent = '🔒 Секреты';
    secretBtn.onclick = (e) => showPage('secret', e);
    
    container.appendChild(secretBtn);
    
    updateHelperMessage('greeting');
    setTimeout(() => {
        alert('✨ Ты разблокировала секретный раздел! 🔒');
    }, 500);
}