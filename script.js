document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
        {
            question: "три коробки: на одній написано «Яблука», на другій — «Груші», на третій — «Яблука і груші». Усі написи неправильні. Скільки фруктів мінімально потрібно витягнути, щоб правильно визначити вміст усіх коробок?",
            answers: ["2", "3", "1", "4"],
            correct: 2
        },
        
         {
            question: "Двоє батьків і двоє синів пішли на риболовлю. Вони зловили 3 риби, і кожному дісталося по одній. Як це можливо?",
            answers: ["Їх було троє: дідусь, батько і син", "Один не їв рибу", "Риби були різного розміру", "Один отримав дві риби"],
            correct: 0
        },
         {
            question: "У кімнаті чотири кути. У кожному куті сидить кіт, і навпроти кожного кота — три коти. Скільки всього котів у кімнаті?",
            answers: ["7", "4", "11", "16"],
            correct: 1
        },
          {
            question: "Продовж послідовність: 1, 1, 2, 3, 5, 8, 13, ...",
            answers: ["21", "18", "16", "24"],
            correct: 0
        },
                  {
            question: "Є 9 однакових на вигляд монет, одна з яких легша за інші. Як мінімум за скільки зважувань на терезах без гир можна знайти легшу монету?",
            answers: ["2", "3", "5", "4"],
            correct: 0
        },
        {
            question: " У родині кожна дівчинка має стільки ж братів, скільки сестер, а кожен хлопчик має вдвічі менше братів, ніж сестер. Скільки в родині хлопчиків і дівчаток?",
            answers: [" 3 хлопчики та 4 дівчинки", "4 хлопчики та 3 дівчинки", "3 хлопчики та 3 дівчинки", "2 хлопчики та 4 дівчинки "],
            correct: 3
        },
    ];
    
  const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');

    let questionIndex = 0;
    let score = 0;
    let timer = 15; 
    const timerDisplay = document.querySelector('#timer');
    let interval; 
    
    function showQuestion(question) {

        clearInterval(interval); 
        startTimer();

        answersContainer.innerHTML = '';
        questionText.innerText = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.innerText = question.answers[i];
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);

        }
    }
    showQuestion(questions[questionIndex]);
   
    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }
    
    function checkAnswer(button, i) {
        if (i == questions[questionIndex].correct) {
            score++;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
        }
       
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.disabled = true;
        })
    
        setTimeout(nextQuestion, 1000);
    }


    
    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
        const finalScore = document.querySelector('#final-score');
        finalScore.innerText = score;
    }
    // Завдання 3 - Керування екранами (JS)
    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        showQuestion(questions[questionIndex]);
    }

    startBtn.addEventListener('click', startGame);


  
    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    restartBtn.addEventListener('click', () => {
        startGame();
        resultScreen.classList.add('hide');
    });

});
