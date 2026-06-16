// قاعدة بيانات المنهج التعليمي: مقسمة لمستويات وكل مستوى له أسئلته المختلفة
const levelsData = {
    1: {
        name: "المستوى 1: الأساسيات",
        questions: [
            {
                type: "choice",
                title: "ترجم هذه الجملة:",
                question: "Hello",
                options: ["مرحباً", "وداعاً", "شكراً", "نعم"],
                correct: "مرحباً"
            },
            {
                type: "listening",
                title: "استمع واكتب الجملة بالإنجليزية:",
                question: "The cat is black",
                correct: "The cat is black"
            }
        ]
    },
    2: {
        name: "المستوى 2: التعارف",
        questions: [
            {
                type: "choice",
                title: "كيف تقول 'ما اسمك؟' بالإنجليزية:",
                question: "ما اسمك؟",
                options: ["How are you?", "What is your name?", "Where are you?", "Good morning"],
                correct: "What is your name?"
            },
            {
                type: "listening",
                title: "استمع واكتب الجملة بالإنجليزية:",
                question: "Nice to meet you",
                correct: "Nice to meet you"
            }
        ]
    },
    3: {
        name: "المستوى 3: الحياة اليومية",
        questions: [
            {
                type: "choice",
                title: "ترجم الجملة التالية:",
                question: "I eat breakfast.",
                options: ["أنا أتناول الفطور", "أنا أشرب الحليب", "أنا أنام مبكراً", "الجو جميل"],
                correct: "أنا أتناول الفطور"
            },
            {
                type: "listening",
                title: "استمع واكتب ما تسمعه بالإنجليزية:",
                question: "I coffee",
                correct: "I drink coffee"
            }
        ]
    }
};

let totalXp = 0; // مجموع نقاط المستخدم في التطبيق ككل
let currentLevelId = null;
let currentQuestionIndex = 0;
let selectedAnswer = null;
let currentLevelXp = 0;

// دالة توليد واجهة المستويات الرئيسية
function initLevelsScreen() {
    document.getElementById("levelsScreen").classList.remove("hidden");
    document.getElementById("quizScreen").classList.add("hidden");
    document.getElementById("totalXpCount").textContent = totalXp;

    const levelsGrid = document.getElementById("levelsGrid");
    levelsGrid.innerHTML = "";

    // إنشاء أزرار علمية متتالية لكل مستوى في قاعدة البيانات
    Object.keys(levelsData).forEach(levelId => {
        const levelContainer = document.createElement("div");
        levelContainer.style.textAlign = "center";

        const btn = document.createElement("button");
        btn.className = "level-card";
        btn.textContent = `⭐ ${levelId}`;
        btn.onclick = () => startLevel(levelId);

        const title = document.createElement("div");
        title.className = "level-title-text";
        title.textContent = levelsData[levelId].name;

        levelContainer.appendChild(btn);
        levelContainer.appendChild(title);
        levelsGrid.appendChild(levelContainer);
    });
}

// دالة بدء مستوى معين
function startLevel(levelId) {
    currentLevelId = levelId;
    currentQuestionIndex = 0;
    currentLevelXp = 0;
    
    document.getElementById("levelsScreen").classList.add("hidden");
    document.getElementById("quizScreen").classList.remove("hidden");
    document.getElementById("xpCount").textContent = currentLevelXp;

    loadQuestion();
}

// دالة تحميل السؤال الحالي داخل المستوى المختار
function loadQuestion() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    
    document.getElementById("questionTitle").textContent = currentQuestion.title;
    document.getElementById("feedbackMessage").className = "feedback-message hidden";
    
    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تحقق من الإجابة";
    actionBtn.onclick = checkAnswer;
    actionBtn.style.backgroundColor = "#58cc02";
    actionBtn.style.borderBottomColor = "#46a302";

    const optionsContainer = document.getElementById("optionsContainer");
    const inputContainer = document.getElementById("inputContainer");
    const listenBtn = document.getElementById("listenBtn");
    const questionText = document.getElementById("questionText");

    if (currentQuestion.type === "choice") {
        optionsContainer.classList.remove("hidden");
        inputContainer.classList.add("hidden");
        listenBtn.classList.add("hidden");
        questionText.classList.remove("hidden");
        questionText.textContent = currentQuestion.question;

        optionsContainer.innerHTML = "";
        selectedAnswer = null;
        currentQuestion.options.forEach(option => {
            const button = document.createElement("button");
            button.className = "option-btn";
            button.textContent = option;
            button.onclick = () => selectOption(button, option);
            optionsContainer.appendChild(button);
        });
    } else if (currentQuestion.type === "listening") {
        optionsContainer.classList.add("hidden");
        inputContainer.classList.remove("hidden");
        listenBtn.classList.remove("hidden");
        questionText.classList.add("hidden");
        
        document.getElementById("userTextInput").value = "";
        selectedAnswer = null;
        
        listenToText();
    }

    const progressPercent = (currentQuestionIndex / activeQuestions.length) * 100;
    document.getElementById("progressBar").style.width = `${progressPercent}%`;
}

function listenToText() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const utterance = new SpeechSynthesisUtterance(currentQuestion.question);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
}

function selectOption(button, optionValue) {
    const buttons = document.querySelectorAll(".option-btn");
    buttons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedAnswer = optionValue;
}

function checkAnswer() {
    const activeQuestions = levelsData[currentLevelId].questions;
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const feedbackMessage = document.getElementById("feedbackMessage");
    let isCorrect = false;

    if (currentQuestion.type === "choice") {
        if (!selectedAnswer) {
            alert("الرجاء اختيار إجابة أولاً!");
            return;
        }
        isCorrect = (selectedAnswer === currentQuestion.correct);
    } else if (currentQuestion.type === "listening") {
        const userInput = document.getElementById("userTextInput").value.trim();
        if (userInput === "") {
            alert("الرجاء كتابة الجملة التي استمعت إليها!");
            return;
        }
        isCorrect = (userInput.toLowerCase() === currentQuestion.correct.toLowerCase());
    }

    feedbackMessage.classList.remove("hidden");

    if (isCorrect) {
        feedbackMessage.textContent = "إجابة رائعة وصحيحة! ممتع جداً.";
        feedbackMessage.className = "feedback-message correct";
        currentLevelXp += 10;
        document.getElementById("xpCount").textContent = currentLevelXp;
    } else {
        feedbackMessage.textContent = `الإجابة الصحيحة هي: (${currentQuestion.correct})`;
        feedbackMessage.className = "feedback-message incorrect";
    }

    const actionBtn = document.getElementById("actionBtn");
    actionBtn.textContent = "تابع";
    actionBtn.onclick = nextQuestion;
    actionBtn.style.backgroundColor = "#1cb0f6";
    actionBtn.style.borderBottomColor = "#1899d6";
}

function nextQuestion() {
    const activeQuestions = levelsData[currentLevelId].questions;
    currentQuestionIndex++;

    if (currentQuestionIndex < activeQuestions.length) {
        loadQuestion();
    } else {
        // إنهاء المستوى بنجاح
        totalXp += currentLevelXp; // إضافة نقاط المستوى للمجموع الكلي
        
        document.getElementById("progressBar").style.width = "100%";
        document.getElementById("optionsContainer").classList.add("hidden");
        document.getElementById("inputContainer").classList.add("hidden");
        document.getElementById("listenBtn").classList.add("hidden");
        
        const questionText = document.getElementById("questionText");
        questionText.classList.remove("hidden");
        questionText.textContent = `تهانينا! لقد أتممت ${levelsData[currentLevelId].name} بنجاح.`;
        
        document.getElementById("questionTitle").textContent = "اكتمل المستوى!";
        document.getElementById("feedbackMessage").className = "feedback-message correct";
        document.getElementById("feedbackMessage").textContent = `حصلت على ${currentLevelXp} نقطة خبرة في هذا المستوى.`;
        
        const actionBtn = document.getElementById("actionBtn");
        actionBtn.textContent = "العودة للمستويات الرئيسية";
        actionBtn.onclick = exitToLevels;
    }
}

function exitToLevels() {
    window.speechSynthesis.cancel(); // إيقاف أي صوت متبقي علمياً
    initLevelsScreen(); // العودة للشاشة الرئيسية تحديث البيانات
}

// تشغيل النظام تلقائياً عند فتح الصفحة لأول مرة
window.onload = initLevelsScreen;