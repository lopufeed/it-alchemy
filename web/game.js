(() => {
  "use strict";

  const language = navigator.language || navigator.languages?.[0] || "en";
  const english = !/^ru(?:-|$)/i.test(language);
  const localize = (ru, en) => english ? en : ru;
  if (english) {
    document.documentElement.lang = "en";
    document.querySelector('meta[name="description"]').content =
      "Combine elements on an engineer's workbench to build a virtual assistant.";
    document.querySelectorAll("[data-en]").forEach(node => { node.textContent = node.dataset.en; });
    document.querySelectorAll("[data-en-label]").forEach(node => {
      node.setAttribute("aria-label", node.dataset.enLabel);
    });
  }

  // Source element IDs and recipes are kept from the original 2nd Chance database.
  const elements = {
    1: { name: localize("бит", "bit"), group: "foundations", icon: [314,268,68,67], note: "Минимальная единица цифровой информации" },
    2: { name: localize("данные", "data"), group: "foundations", icon: [1922,66,68,44], note: "Сведения, из которых можно собрать структуру" },
    21: { name: localize("человек", "person"), group: "foundations", icon: [242,685,70,66], note: "Источник вопросов, опыта и смысла" },
    3: { name: localize("программа", "program"), group: "foundations", icon: [525,509,70,62], note: "Последовательность команд для машины" },
    41: { name: localize("железо", "hardware"), group: "foundations", icon: [171,975,70,48], note: "Физическая основа вычислений" },
    161: { name: localize("деньги", "money"), group: "foundations", icon: [597,196,61,70], note: "Ресурс для проверки идеи в реальном мире" },
    63: { name: localize("интернет", "internet"), group: "foundations", icon: [171,768,68,68], note: "Глобальная сеть связанных компьютеров" },
    22: { name: localize("айтишник", "IT specialist"), group: "infrastructure", icon: [242,953,70,66], note: "Человек, который умеет разговаривать с машинами" },
    83: { name: localize("образование", "education"), group: "intelligence", icon: [873,394,70,54], note: "Знание, построенное на данных и опыте" },
    25: { name: localize("программист", "programmer"), group: "infrastructure", icon: [1070,354,63,42], note: "Специалист, который превращает задачу в код" },
    7: { name: localize("база данных", "database"), group: "infrastructure", icon: [388,563,64,68], note: "Организованное хранилище сведений" },
    65: { name: localize("поисковик", "search engine"), group: "infrastructure", icon: [101,425,69,69], note: "Индекс помогает находить нужное в сети" },
    85: { name: localize("стартап", "startup"), group: "infrastructure", icon: [242,338,68,68], note: "Команда проверяет новую идею на практике" },
    24: { name: localize("инвестор", "investor"), group: "infrastructure", icon: [101,0,69,70], note: "Человек вкладывает ресурсы в перспективную идею" },
    163: { name: localize("технология", "technology"), group: "infrastructure", icon: [738,119,57,71], note: "Метод, который превращает идею в полезный инструмент" },
    42: { name: localize("микросхема", "microchip"), group: "infrastructure", icon: [0,515,70,70], note: "Крошечная схема обрабатывает цифровые сигналы" },
    44: { name: localize("процессор", "processor"), group: "infrastructure", icon: [101,916,69,68], note: "Вычислительные блоки выполняют инструкции" },
    47: { name: localize("компьютер", "computer"), group: "infrastructure", icon: [525,698,70,62], note: "Вычислительная система собирается в единое целое" },
    49: { name: localize("смартфон", "smartphone"), group: "infrastructure", icon: [1019,842,40,69], note: "Компьютер, связь и датчики в одном устройстве" },
    96: { name: localize("глубокое обучение", "deep learning"), group: "intelligence", icon: [525,320,71,62], note: "Модель ищет закономерности в примерах" },
    5: { name: localize("искусственный интеллект", "artificial intelligence"), group: "intelligence", icon: [873,449,70,54], note: "Модель обобщает примеры и решает новые задачи" },
    11: { name: localize("виртуальный помощник", "virtual assistant"), group: "intelligence", icon: [1019,912,38,72], note: "Обученная модель встречается с персональным устройством" },
    23: { name: localize("общество", "society"), group: "infrastructure", icon: [1905,0,70,47], note: "Люди создают систему, в которой идеи проходят проверку" },
    86: { name: localize("бета тест", "beta test"), group: "infrastructure", icon: [1070,577,36,71], note: "Первые пользователи находят то, что не заметила команда" },
  };

  const recipes = [
    { pair: [1,2], result: 3, main: true },
    { pair: [3,41], result: 63, main: true },
    { pair: [1,21], result: 22, main: true },
    { pair: [22,2], result: 25, main: true },
    { pair: [3,63], result: 65, main: true },
    { pair: [25,65], result: 85, main: true },
    { pair: [21,161], result: 24, main: true },
    { pair: [24,85], result: 163, main: true },
    { pair: [1,41], result: 42, main: true },
    { pair: [42,41], result: 44, main: true },
    { pair: [42,44], result: 47, main: true },
    { pair: [47,163], result: 49, main: true },
    { pair: [21,2], result: 83, main: true },
    { pair: [3,83], result: 96, main: true },
    { pair: [3,96], result: 5, main: true },
    { pair: [49,5], result: 11, main: true },
    { pair: [2,3], result: 7 },
    { pair: [21,63], result: 23 },
    { pair: [85,23], result: 86 },
  ];
  const mainOrder = recipes.filter((recipe) => recipe.main).map((recipe) => recipe.result);
  const starterIds = [1,2,21,41,161];
  const pairKey = (pair) => [...pair].sort((a,b) => a-b).join("+");
  const recipeByPair = new Map(recipes.map((recipe) => [pairKey(recipe.pair), recipe]));

  const inventory = document.querySelector("#inventory");
  const slots = [document.querySelector("#slot-one"), document.querySelector("#slot-two")];
  const progressTrack = document.querySelector("#progress-track");
  const progressFill = document.querySelector("#progress-fill");
  const nextReaction = document.querySelector("#next-reaction");
  const nextFormula = document.querySelector("#next-formula");
  const feedback = document.querySelector("#reaction-feedback");
  const creationReveal = document.querySelector("#creation-reveal");
  const creationRevealIcon = document.querySelector("#creation-reveal-icon");
  const creationRevealName = document.querySelector("#creation-reveal-name");
  const restartButton = document.querySelector("#restart-button");
  const lab = document.querySelector(".lab");
  const labStickyMarker = document.querySelector("#lab-sticky-marker");
  const hintButton = document.querySelector("#hint-button");
  const quizDialog = document.querySelector("#quiz-dialog");
  const quizQuestion = document.querySelector("#quiz-question");
  const quizOptions = document.querySelector("#quiz-options");
  const quizFeedback = document.querySelector("#quiz-feedback");
  const quizClose = document.querySelector("#quiz-close");
  const undiscoveredList = document.querySelector("#undiscovered-list");
  const undiscoveredCount = document.querySelector("#undiscovered-count");
  const undiscoveredPanel = document.querySelector("#undiscovered-panel");
  const labInstruction = document.querySelector("#lab-instruction");
  const completionMessage = document.querySelector("#completion-message");
  const deskBackdrop = document.querySelector("#desk-backdrop");
  const devTrigger = document.querySelector("#dev-trigger");
  const devDialog = document.querySelector("#dev-dialog");
  const devClose = document.querySelector("#dev-close");
  const devElements = document.querySelector("#dev-elements");
  const sounds = {
    new: Object.assign(new Audio("./assets/open-element.wav"),{ volume: .16 }),
    repeat: Object.assign(new Audio("./assets/known-reaction.wav"),{ volume: .09 }),
    startup: Object.assign(new Audio("./assets/known-reaction.wav"),{ volume: .065 }),
    error: Object.assign(new Audio("./assets/ui-sounds/ui_error_01.wav"),{ volume: .045 }),
    select: Object.assign(new Audio("./assets/ui-sounds/ui_select_01.wav"),{ volume: .045 }),
  };
  const uiClickSounds = [
    Object.assign(new Audio("./assets/ui-sounds/ui_click_01.wav"),{ volume: .075 }),
    Object.assign(new Audio("./assets/ui-sounds/ui_click_02.wav"),{ volume: .075 }),
  ];
  const backgroundMusic = Object.assign(new Audio("./assets/it_alchemy_original_loop.wav"),{ volume: .075, loop: true, preload: "none" });
  let backgroundMusicStarted = false;

  function startBackgroundMusic() {
    if (backgroundMusicStarted) return;
    backgroundMusic.play().then(() => { backgroundMusicStarted = true; }).catch(() => {});
  }
  document.addEventListener("pointerdown",startBackgroundMusic);
  document.addEventListener("keydown",startBackgroundMusic);
  startBackgroundMusic();

  const questions = english ? [
    { question: "How many bits are in a byte?", answers: ["8", "10", "16"], correct: 0 },
    { question: "Which component runs program instructions?", answers: ["Processor", "Monitor", "Keyboard"], correct: 0 },
    { question: "Where would you store structured records?", answers: ["In a database", "In a search engine", "In a microchip"], correct: 0 },
    { question: "What connects computers around the world?", answers: ["The internet", "A processor", "A smartphone"], correct: 0 },
    { question: "Which digits does binary use?", answers: ["0 and 1", "1 and 2", "0 and 9"], correct: 0 },
    { question: "What does a search engine do?", answers: ["Finds pages that match a query", "Starts the processor", "Stores battery power"], correct: 0 },
    { question: "What is source code?", answers: ["Instructions written in a programming language", "A list of computer parts", "A website address"], correct: 0 },
    { question: "Which type of memory loses its contents when the power goes off?", answers: ["RAM", "Flash drive", "Hard drive"], correct: 0 },
    { question: "What does an algorithm specify?", answers: ["The steps to solve a problem", "The Wi-Fi password", "The size of the screen"], correct: 0 },
    { question: "What does a beta test show?", answers: ["How a product works for real users", "How fast the developer types", "What color the computer case is"], correct: 0 },
    { question: "Where do cloud services usually store data?", answers: ["On remote servers", "Only in the monitor", "In the power cable"], correct: 0 },
    { question: "What is a web browser for?", answers: ["Viewing web pages", "Building microchips", "Generating electricity"], correct: 0 },
    { question: "What keeps your files when you turn off your computer?", answers: ["A storage drive", "RAM", "The processor cache"], correct: 0 },
    { question: "What does a startup investor do?", answers: ["Funds the company's growth", "Writes all the code", "Checks the internet speed"], correct: 0 },
    { question: "What do programmers call an error in a program?", answers: ["A bug", "A byte", "A port"], correct: 0 },
    { question: "What can an API help programs do?", answers: ["Exchange data", "Cool the processor", "Press keys"], correct: 0 },
    { question: "What does a machine learning model learn from?", answers: ["Training examples", "The color of the case", "The length of the cable"], correct: 0 },
    { question: "What do programmers usually do?", answers: ["Write and edit code", "Generate electricity", "Load paper into printers"], correct: 0 },
    { question: "What helps a model learn patterns?", answers: ["Relevant and varied data", "A brighter screen", "More keys on the keyboard"], correct: 0 },
    { question: "What does a user interface determine?", answers: ["How people interact with a program", "How a power socket works", "How fast a fan spins"], correct: 0 },
  ] : [
    { question: "Сколько бит в одном байте?", answers: ["8", "10", "16"], correct: 0 },
    { question: "Что выполняет команды программы?", answers: ["Процессор", "Монитор", "Клавиатура"], correct: 0 },
    { question: "Где хранят упорядоченные данные?", answers: ["В базе данных", "В поисковике", "В микросхеме"], correct: 0 },
    { question: "Что соединяет компьютеры по всему миру?", answers: ["Интернет", "Процессор", "Смартфон"], correct: 0 },
    { question: "Какие цифры используются в двоичной системе?", answers: ["0 и 1", "1 и 2", "0 и 9"], correct: 0 },
    { question: "Что делает поисковик?", answers: ["Находит страницы по запросу", "Запускает процессор", "Хранит заряд батареи"], correct: 0 },
    { question: "Что такое исходный код?", answers: ["Текст инструкций программы", "Список деталей компьютера", "Адрес сайта"], correct: 0 },
    { question: "Какая память очищается после выключения компьютера?", answers: ["Оперативная память", "Флеш-накопитель", "Жёсткий диск"], correct: 0 },
    { question: "Зачем программе нужен алгоритм?", answers: ["Чтобы задать порядок действий", "Чтобы подключиться к Wi-Fi", "Чтобы увеличить экран"], correct: 0 },
    { question: "Что проверяют во время бета-теста?", answers: ["Работу продукта с пользователями", "Скорость печати разработчика", "Цвет корпуса компьютера"], correct: 0 },
    { question: "Где обычно находятся данные облачного сервиса?", answers: ["На удалённых серверах", "Только в мониторе", "В кабеле питания"], correct: 0 },
    { question: "Для чего нужен браузер?", answers: ["Открывать веб-страницы", "Собирать микросхемы", "Создавать электрический ток"], correct: 0 },
    { question: "Что хранит файлы даже после выключения компьютера?", answers: ["Накопитель", "Оперативная память", "Кэш процессора"], correct: 0 },
    { question: "Что делает инвестор стартапа?", answers: ["Вкладывает ресурсы в развитие", "Пишет все тексты программы", "Проверяет скорость интернета"], correct: 0 },
    { question: "Как обычно называют ошибку в программе?", answers: ["Баг", "Байт", "Порт"], correct: 0 },
    { question: "Для чего используют API?", answers: ["Чтобы программы обменивались данными", "Чтобы охлаждать процессор", "Чтобы сжимать клавиши"], correct: 0 },
    { question: "На чём обучается модель машинного обучения?", answers: ["На примерах данных", "На цвете корпуса", "На длине кабеля"], correct: 0 },
    { question: "Что обычно делает программист?", answers: ["Создаёт и изменяет код", "Производит электричество", "Настраивает бумагу для принтера"], correct: 0 },
    { question: "Что помогает модели лучше находить закономерности?", answers: ["Подходящие и разнообразные данные", "Более яркий экран", "Больше кнопок на клавиатуре"], correct: 0 },
    { question: "Что описывает пользовательский интерфейс?", answers: ["Как человек взаимодействует с программой", "Как устроена розетка", "Как быстро вращается вентилятор"], correct: 0 },
  ];

  let discovered = new Set(starterIds);
  let selected = [null,null];
  let activeSlot = 0;
  let mixing = false;
  let clearingSelection = false;
  let slotClearTimer;
  let hasMadeReaction = false;
  let hintUnlocked = false;
  const startingMistakesForHint = 3;
  const maxMistakesForHint = 5;
  let mistakesForHint = startingMistakesForHint;
  let mistakesSinceHint = 0;
  let firstChosenId = null;
  const askedQuestions = new Set();
  const failedPairs = new Set();
  let revealTimer = null;
  let discoveryDepartureTimer;
  let revealedDiscoveryId = null;
  const pendingDiscoveryIds = new Set();
  const discoverySprites = new Set();
  const discoveryGlowDuration = 990;
  const discoveryGlowStarts = new Map();

  function playSound(name) {
    const sound = name === "click"
      ? uiClickSounds[Math.floor(Math.random()*uiClickSounds.length)]
      : sounds[name];
    if (!sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
  const pulseTimers = new WeakMap();
  if (labStickyMarker && "IntersectionObserver" in window) {
    const labStickyObserver = new IntersectionObserver(([entry]) => {
      const isStuck = window.matchMedia("(max-width:760px)").matches && !entry.isIntersecting && entry.boundingClientRect.top < 0;
      lab.classList.toggle("is-stuck",isStuck);
    },{ threshold: 0 });
    labStickyObserver.observe(labStickyMarker);
  }

  const firstBenchIcons = {
    2: "2-bench-disk.webp",
    21: "21-bench-id-profile.webp",
    41: "41-bench-case.webp",
  };

  function elementIconPath(id) {
    return `./assets/elements-final/${firstBenchIcons[id] ?? `${id}-bench.webp`}`;
  }

  function applyElementIcon(node,id) {
    node.style.backgroundImage = `url("${elementIconPath(id)}")`;
    node.style.backgroundPosition = "center";
    node.style.backgroundSize = "contain";
  }

  function updateProgress() {
    const count = mainOrder.filter((id) => discovered.has(id)).length;
    const finished = discovered.has(11);
    const progress = finished ? mainOrder.length : count;
    progressTrack.setAttribute("aria-valuenow",String(progress));
    progressFill.style.width = `${progress/mainOrder.length*100}%`;
    const worldStage = finished ? 3 : discovered.has(5) ? 2 : discovered.has(85) ? 1 : 0;
    document.body.dataset.world = String(worldStage);
    const progressRatio = progress / mainOrder.length;
    const deskStage = progressRatio >= .9 ? 4 : progressRatio >= .7 ? 3 : progressRatio >= .45 ? 2 : progressRatio >= .2 ? 1 : 0;
    deskBackdrop.dataset.stage = String(deskStage);
    deskBackdrop.dataset.chip = String(discovered.has(42));
    deskBackdrop.dataset.processor = String(discovered.has(44));
    deskBackdrop.dataset.computer = String(discovered.has(47));
    deskBackdrop.dataset.phone = String(finished || discovered.has(49));
    labInstruction.hidden = hasMadeReaction;
    const next = !finished && recipes.find((recipe) => recipe.main && !discovered.has(recipe.result));
    if (next && hintUnlocked) {
      nextFormula.textContent = `${localize("Попробуй", "Try")} ${elements[next.pair[0]].name} + ${elements[next.pair[1]].name}`;
      nextReaction.hidden = false;
    } else {
      nextReaction.hidden = true;
    }
    hintButton.hidden = !next || hintUnlocked || mistakesSinceHint < mistakesForHint;
  }

  function openQuiz() {
    if (hintButton.hidden || quizDialog.open) return;
    playSound("click");
    const availableQuestions = questions.map((_,index) => index).filter((index) => !askedQuestions.has(index));
    if (!availableQuestions.length) askedQuestions.clear();
    const freshQuestions = availableQuestions.length ? availableQuestions : questions.map((_,index) => index);
    const questionIndex = freshQuestions[Math.floor(Math.random()*freshQuestions.length)];
    askedQuestions.add(questionIndex);
    const item = questions[questionIndex];
    quizQuestion.textContent = item.question;
    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";
    quizOptions.replaceChildren();
    const answers = item.answers.map((text,index) => ({ text, correct: index === item.correct }));
    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }

    answers.forEach(({ text, correct }) => {
      const option = document.createElement("button");
      option.type = "button";
      option.textContent = text;
      option.addEventListener("click",() => {
        const resultClass = correct ? "is-correct" : "is-wrong";
        playSound(correct ? "select" : "error");
        quizOptions.querySelectorAll("button").forEach((button) => { button.disabled = true; });
        option.classList.add(resultClass);
        quizFeedback.classList.add(resultClass);
        quizFeedback.textContent = correct ? localize("Подсказка открыта", "Hint unlocked") : localize("Попробуй ещё", "Try again");
        hintUnlocked = correct;
        mistakesSinceHint = 0;
        if (correct) mistakesForHint = Math.min(mistakesForHint + 1, maxMistakesForHint);
        updateProgress();
        window.setTimeout(() => {
          if (quizDialog.open && quizOptions.contains(option)) quizDialog.close();
        }, correct ? 460 : 650);
      });
      quizOptions.append(option);
    });
    quizDialog.showModal();
  }

  function renderInventory() {
    const scrollTop = inventory.scrollTop;
    inventory.replaceChildren();
    discovered.forEach((id) => {
      const element = elements[id];
      const selectedHere = selected.includes(id);
      const isLanding = pendingDiscoveryIds.has(id);
      const hasPairSelection = firstChosenId !== null && selected.some((selectedId) => selectedId !== null);
      const triedWithFirst = hasPairSelection && failedPairs.has(pairKey([firstChosenId,id]));
      const currentPairKey = hasPairSelection ? pairKey([firstChosenId,id]) : null;
      const possibleRecipe = currentPairKey === null ? null : recipeByPair.get(currentPairKey);
      const canCombine = possibleRecipe !== null && possibleRecipe !== undefined && discovered.has(possibleRecipe.result);
      const card = document.createElement("button");
      card.type = "button";
      card.className = `element-card${element.name.length > 14 && id !== 96 ? " is-long-name" : ""}${id === 96 ? " is-single-line" : ""}${selectedHere ? " is-selected" : ""}${triedWithFirst ? " is-tried" : ""}${canCombine ? " is-reactive" : ""}${isLanding ? " is-awaiting-discovery" : ""}`;
      card.disabled = isLanding;
      card.dataset.id = String(id);
      const accessibleLabel = triedWithFirst
        ? `${element.name}, ${localize("уже пробовали с", "already tried with")} ${elements[firstChosenId].name}`
        : canCombine
          ? `${element.name}, ${localize("получится", "makes")} ${elements[possibleRecipe.result].name}`
          : element.name;
      card.setAttribute("aria-label",accessibleLabel);
      card.setAttribute("aria-pressed",String(selectedHere));
      card.innerHTML = `<span class="element-icon" aria-hidden="true"></span><span class="element-name">${element.name}</span>`;
      inventory.append(card);
      applyElementIcon(card.querySelector(".element-icon"),id);
      applyDiscoveryGlow(card,id);
      card.addEventListener("click",() => choose(id));
    });
    inventory.scrollTop = scrollTop;
    renderUndiscoveredElements();
    updateProgress();
  }

  function renderDevElements() {
    devElements.replaceChildren();
    Object.entries(elements).forEach(([rawId,element]) => {
      const id = Number(rawId);
      const button = document.createElement("button");
      const icon = document.createElement("span");
      const name = document.createElement("span");
      const isDiscovered = discovered.has(id);
      button.type = "button";
      button.className = "dev-element";
      button.disabled = isDiscovered;
      button.setAttribute("aria-label",isDiscovered ? `${element.name}, ${localize("уже получен", "already unlocked")}` : `${localize("Получить:", "Unlock:")} ${element.name}`);
      icon.className = "dev-element-icon";
      icon.setAttribute("aria-hidden","true");
      name.className = "dev-element-name";
      name.textContent = isDiscovered ? `${element.name} ${localize("· есть", "· unlocked")}` : element.name;
      button.append(icon,name);
      applyElementIcon(icon,id);
      button.addEventListener("click",() => {
        if (discovered.has(id)) return;
        if (id !== 11) playSound("new");
        discovered.add(id);
        hintUnlocked = false;
        renderInventory();
        renderDevElements();
        if (id === 11) {
          devDialog.close();
          beginFinale();
        }
      });
      devElements.append(button);
    });
  }

  function renderUndiscoveredElements() {
    const missing = Object.keys(elements).map(Number).filter((id) => !discovered.has(id));
    undiscoveredCount.textContent = String(missing.length);
    undiscoveredList.replaceChildren();
    missing.forEach((id) => {
      const unknown = document.createElement("img");
      unknown.className = "unknown-element";
      unknown.src = elementIconPath(id);
      unknown.alt = "";
      unknown.setAttribute("aria-hidden","true");
      undiscoveredList.append(unknown);
    });
    undiscoveredPanel.hidden = missing.length === 0;
  }

  function renderSlots() {
    slots.forEach((button,index) => {
      const id = selected[index];
      const icon = button.querySelector(".socket-icon");
      const label = button.querySelector(".socket-name");
      button.classList.toggle("is-active",index===activeSlot);
      button.classList.toggle("is-filled",Boolean(id));
      icon.classList.toggle("is-empty",!id);
      label.textContent = id ? elements[id].name : "";
      if (id) applyElementIcon(icon,id);
      else icon.style.backgroundImage = "none";
      button.setAttribute("aria-label", english
        ? `${index === 0 ? "Left" : "Right"} slot: ${id ? elements[id].name : "empty"}. Select to clear`
        : `${index===0 ? "Левая" : "Правая"} колба${id ? `: ${elements[id].name}` : " пустая"}. Нажми, чтобы очистить`);
    });
    if (!mixing) lab.classList.remove("is-mixing");
  }

  function choose(id) {
    const finale = document.body.dataset.finale;
    if (mixing || clearingSelection || pendingDiscoveryIds.has(id) || (finale && finale !== "ready")) return;
    const alreadySelectedSlot = selected.indexOf(id);
    if (alreadySelectedSlot !== -1) {
      clearSlot(alreadySelectedSlot);
      return;
    }
    if (selected[0] === null && selected[1] === null) {
      firstChosenId = id;
      playSound("select");
    }
    const slotIndex = activeSlot;
    const source = inventory.querySelector(`[data-id="${id}"] .element-icon`);
    const target = slots[activeSlot].querySelector(".socket-icon");
    animateSelection(source,target,id);
    selected[activeSlot] = id;
    const other = activeSlot===0 ? 1 : 0;
    activeSlot = selected[other]===null ? other : activeSlot;
    feedback.textContent = "";
    feedback.className = "reaction-feedback";
    renderSlots();
    renderInventory();
    const selectedCard = inventory.querySelector(`[data-id="${id}"]`);
    if (selectedCard) pulse(selectedCard,"is-selection-pop",230);
    pulse(slots[slotIndex],"is-arriving",240);
    if (selected[0] && selected[1]) runReaction();
  }

  function pulse(node,className,duration) {
    let timers = pulseTimers.get(node);
    if (!timers) { timers = new Map(); pulseTimers.set(node,timers); }
    const previous = timers.get(className);
    if (previous) window.clearTimeout(previous);
    node.classList.remove(className);
    void node.offsetWidth;
    node.classList.add(className);
    timers.set(className,window.setTimeout(() => {
      node.classList.remove(className);
      timers.delete(className);
    },duration));
  }

  function animateSelection(source,target,id) {
    if (!source || !target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = source.getBoundingClientRect();
    const end = target.getBoundingClientRect();
    const flying = document.createElement("img");
    flying.className = "flying-element";
    flying.src = elementIconPath(id);
    flying.alt = "";
    flying.style.left = `${start.left}px`;
    flying.style.top = `${start.top}px`;
    flying.style.width = `${start.width}px`;
    flying.style.height = `${start.height}px`;
    document.body.append(flying);
    const dx = end.left + end.width/2 - start.left - start.width/2;
    const dy = end.top + end.height/2 - start.top - start.height/2;
    flying.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: `translate(${dx*.56}px,${dy*.56-20}px) scale(1.13)`, opacity: 1, offset: .48 },
      { transform: `translate(${dx}px,${dy}px) scale(.8)`, opacity: 0 }
    ],{ duration: 250,easing: "cubic-bezier(.22,.7,.25,1)" }).finished.then(() => flying.remove(),() => flying.remove());
  }

  function clearSlot(index) {
    if (mixing || clearingSelection || selected[index] === null) return;
    playSound("click");
    const finishClear = () => {
      slots[index].querySelector(".socket-icon").classList.remove("is-removing");
      selected[index] = null;
      firstChosenId = selected.find((id) => id !== null) ?? null;
      activeSlot = index;
      clearingSelection = false;
      feedback.textContent = "";
      feedback.className = "reaction-feedback";
      renderSlots();
      renderInventory();
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishClear();
      return;
    }
    clearingSelection = true;
    slots[index].querySelector(".socket-icon").classList.add("is-removing");
    slotClearTimer = window.setTimeout(finishClear,190);
  }

  function showCreationReveal(id) {
    window.clearTimeout(revealTimer);
    applyElementIcon(creationRevealIcon,id);
    creationRevealName.textContent = elements[id].name;
    creationReveal.hidden = false;
    pulse(creationReveal,"is-visible",1700);
    revealTimer = window.setTimeout(dismissDiscoveryReveal,1700);
  }

  function applyDiscoveryGlow(card,id) {
    const started = discoveryGlowStarts.get(id);
    if (started === undefined) return;
    const elapsed = performance.now() - started;
    if (elapsed >= discoveryGlowDuration) {
      discoveryGlowStarts.delete(id);
      return;
    }

    card.style.setProperty("--discovery-glow-duration",`${discoveryGlowDuration}ms`);
    card.style.setProperty("--discovery-glow-delay",`${-elapsed}ms`);
    pulse(card,"is-discovery-landing",discoveryGlowDuration - elapsed);
  }

  function startDiscoveryGlow(card,id) {
    discoveryGlowStarts.set(id,performance.now());
    applyDiscoveryGlow(card,id);
  }

  function showDiscovery(id) {
    window.clearTimeout(discoveryDepartureTimer);
    if (revealedDiscoveryId !== null) {
      sendDiscoveryToInventory(revealedDiscoveryId);
      if (revealedDiscoveryId !== null) dismissDiscoveryReveal();
    }
    revealedDiscoveryId = id;
    showCreationReveal(id);
    discoveryDepartureTimer = window.setTimeout(() => sendDiscoveryToInventory(id),960);
  }

  function landDiscovery(id,glow) {
    if (!pendingDiscoveryIds.delete(id)) return;
    const card = inventory.querySelector(`[data-id="${id}"]`);
    if (!card) return;
    card.disabled = false;
    card.classList.remove("is-awaiting-discovery");
    if (glow) startDiscoveryGlow(card,id);
  }

  function dismissDiscoveryReveal() {
    creationReveal.hidden = true;
    if (revealedDiscoveryId === null) return;
    landDiscovery(revealedDiscoveryId,false);
    revealedDiscoveryId = null;
  }

  function sendDiscoveryToInventory(id) {
    if (revealedDiscoveryId !== id) return;
    const card = inventory.querySelector(`[data-id="${id}"]`);
    if (!card) return;
    const icon = card.querySelector(".element-icon");
    const target = icon.getBoundingClientRect();
    const grid = inventory.getBoundingClientRect();
    if (target.top < Math.max(grid.top, 0) || target.bottom > Math.min(grid.bottom, window.innerHeight)) return;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      landDiscovery(id,true);
      return;
    }

    const source = creationRevealIcon.getBoundingClientRect();
    window.clearTimeout(revealTimer);
    creationReveal.hidden = true;
    revealedDiscoveryId = null;
    const x = target.left + target.width / 2 - source.left - source.width / 2;
    const y = target.top + target.height / 2 - source.top - source.height / 2;
    const sprite = document.createElement("img");
    sprite.className = "flying-element";
    sprite.src = elementIconPath(id);
    sprite.alt = "";
    sprite.style.left = `${source.left + (source.width - target.width) / 2}px`;
    sprite.style.top = `${source.top + (source.height - target.height) / 2}px`;
    sprite.style.width = `${target.width}px`;
    sprite.style.height = `${target.height}px`;

    discoverySprites.add(sprite);
    document.body.append(sprite);
    const finish = () => {
      sprite.remove();
      if (discoverySprites.delete(sprite)) landDiscovery(id,true);
    };

    sprite.animate([
      { transform:`scale(${source.width / target.width})` },
      { transform:`translate(${x}px, ${y}px) scale(1)` },
    ], { duration:510, easing:"cubic-bezier(.42,0,.24,1)", fill:"both" }).finished.then(finish,finish);
  }

  let reactionClearTimer;
  let finaleTimer;

  function beginFinale() {
    window.clearTimeout(revealTimer);
    window.clearTimeout(discoveryDepartureTimer);
    dismissDiscoveryReveal();
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showCompletion = () => {
      document.body.dataset.finale = "ready";
      completionMessage.hidden = false;
      restartButton.hidden = false;
      restartButton.focus({ preventScroll: true });
    };

    if (reducedMotion) {
      playSound("startup");
      showCompletion();
      return;
    }

    document.body.dataset.finale = "signal";
    finaleTimer = window.setTimeout(() => {
      document.body.dataset.finale = "boot";
      playSound("startup");
      finaleTimer = window.setTimeout(showCompletion, 960);
    }, 500);
  }

  function releaseReactionSlots(success) {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      lab.classList.remove("is-releasing", "is-mixing");
      selected = [null,null];
      if (success) firstChosenId = null;
      activeSlot = 0;
      mixing = false;
      renderSlots();
      renderInventory();
    };

    if (reducedMotion && !success) {
      finish();
      return;
    }

    if (!reducedMotion) lab.classList.add("is-releasing");
    reactionClearTimer = window.setTimeout(finish, success ? 500 : 310);
  }

  function runReaction() {
    if (!selected[0] || !selected[1] || mixing) return;
    const recipe = recipeByPair.get(pairKey(selected));
    if (!recipe) {
      failedPairs.add(pairKey(selected));
      mistakesSinceHint = Math.min(mistakesSinceHint + 1, mistakesForHint);
      if (mistakesSinceHint === mistakesForHint) hintUnlocked = false;
      playSound("error");
      feedback.className = "reaction-feedback is-error";
      feedback.textContent = localize("Не сработало! Попробуй другую пару", "No match! Try another pair");
      // Keep the first element as the comparison anchor so its failed partner
      // stays marked after the slots clear. pairKey is order-independent, so
      // choosing either member first later finds the same tried pair.
      mixing = true;
      pulse(lab,"is-rejected",310);
      releaseReactionSlots(false);
      return;
    }

    hasMadeReaction = true;
    const isNew = !discovered.has(recipe.result);
    const isFinale = isNew && recipe.result === 11;
    if (!isFinale) playSound(isNew ? "new" : "repeat");
    if (isNew) {
      discovered.add(recipe.result);
      if (!isFinale) pendingDiscoveryIds.add(recipe.result);
      hintUnlocked = false;
    }
    mixing = true;
    feedback.textContent = "";
    feedback.className = "reaction-feedback";
    renderInventory();
    renderSlots();
    lab.classList.add("is-mixing");
    pulse(lab,"is-success",570);
    if (isFinale) {
      beginFinale();
    } else if (isNew) {
      showDiscovery(recipe.result);
    } else {
      feedback.className = "reaction-feedback is-repeat";
      feedback.textContent = localize("Элемент уже изобретен", "Element already invented");
      pulse(lab,"is-repeat",430);
    }

    releaseReactionSlots(true);
  }

  function reset() {
    window.clearTimeout(revealTimer);
    window.clearTimeout(discoveryDepartureTimer);
    window.clearTimeout(reactionClearTimer);
    window.clearTimeout(finaleTimer);
    window.clearTimeout(slotClearTimer);
    clearingSelection = false;
    slots.forEach((slot) => slot.querySelector(".socket-icon").classList.remove("is-removing"));
    delete document.body.dataset.finale;
    lab.classList.remove("is-releasing");
    askedQuestions.clear();
    creationReveal.hidden = true;
    failedPairs.clear();
    firstChosenId = null;
    discoverySprites.forEach((sprite) => sprite.remove());
    discoverySprites.clear();
    pendingDiscoveryIds.clear();
    revealedDiscoveryId = null;
    discoveryGlowStarts.clear();
    discovered = new Set(starterIds);
    selected = [null,null];
    activeSlot = 0;
    mixing = false;
    hasMadeReaction = false;
    hintUnlocked = false;
    mistakesSinceHint = 0;
    mistakesForHint = startingMistakesForHint;
    completionMessage.hidden = true;
    restartButton.hidden = true;
    feedback.textContent = "";
    feedback.className = "reaction-feedback";
    renderInventory();
    renderDevElements();
    renderSlots();
    inventory.scrollTop = 0;
    window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  }

  slots.forEach((button,index) => button.addEventListener("click",() => clearSlot(index)));
  restartButton.addEventListener("click",() => { playSound("click"); reset(); });
  hintButton.addEventListener("click",openQuiz);
  devTrigger.addEventListener("click",() => {
    playSound("click");
    if (devDialog.open) devDialog.close();
    else { renderDevElements(); devDialog.showModal(); }
  });
  devClose.addEventListener("click",() => { playSound("click"); devDialog.close(); });
  document.addEventListener("keydown",(event) => {
    if (event.key.toLowerCase() !== "p" || event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    playSound("click");
    if (devDialog.open) devDialog.close();
    else { renderDevElements(); devDialog.showModal(); }
  });
  quizClose.addEventListener("click",() => { playSound("click"); quizDialog.close(); });
  renderInventory();
  renderSlots();
})();

