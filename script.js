let questions = [
    {
        "question": "Wie hoch ist der Mount Everest?",
        "answer_1": "8.611 Meter",
        "answer_2": "8.849 Meter",
        "answer_3": "8.912 Meter",
        "answer_4": "9.012 Meter",
        "right_answer": 2
    },
    {
        "question": "Wie wird Kanada umgangssprachlich genannt?",
        "answer_1": "Der große weiße Norden",
        "answer_2": "Down Under",
        "answer_3": "Das Land der tausend Seen",
        "answer_4": "Die grüne Insel",
        "right_answer": 1
    },
    {
        "question": "Wann starb der Dodo aus?",
        "answer_1": "Um 1590",
        "answer_2": "Um 1690",
        "answer_3": "Um 1790",
        "answer_4": "Um 1890",
        "right_answer": 2
    },
    {
        "question": "Wer schrieb den Song 'Never Say Never'?",
        "answer_1": "Justin Bieber & Jaden Smith",
        "answer_2": "Ed Sheeran & Shawn Mendes",
        "answer_3": "Bruno Mars & Pharrell Williams",
        "answer_4": "Drake & The Weeknd",
        "right_answer": 1
    },
    {
        "question": "Wie tief ist die tiefste Stelle im Marianengraben?",
        "answer_1": "Rund 9.500 Meter",
        "answer_2": "Rund 10.200 Meter",
        "answer_3": "Rund 11.000 Meter",
        "answer_4": "Rund 12.100 Meter",
        "right_answer": 3
    },
    {
        "question": "Wer war Deutschlands erster Bundeskanzler?",
        "answer_1": "Ludwig Erhard",
        "answer_2": "Willy Brandt",
        "answer_3": "Konrad Adenauer",
        "answer_4": "Helmut Schmidt",
        "right_answer": 3
    },
    {
        "question": "Welche Stadt war vor Berlin Deutschlands Hauptstadt?",
        "answer_1": "Frankfurt am Main",
        "answer_2": "Bonn",
        "answer_3": "München",
        "answer_4": "Weimar",
        "right_answer": 2
    },
    {
        "question": "Welcher Schauspieler holte die meisten Oscars?",
        "answer_1": "Leonardo DiCaprio",
        "answer_2": "Tom Hanks",
        "answer_3": "Morgan Freeman",
        "answer_4": "Daniel Day-Lewis",
        "right_answer": 4
    },
    {
        "question": "Wann fand die Wiedervereinigung Deutschlands statt?",
        "answer_1": "9. November 1989",
        "answer_2": "17. Juni 1990",
        "answer_3": "3. Oktober 1990",
        "answer_4": "1. Januar 1991",
        "right_answer": 3
    },
    {
        "question": "Wie wird der Bigfoot in Australien genannt?",
        "answer_1": "Yeti",
        "answer_2": "Yowie",
        "answer_3": "Wendigo",
        "answer_4": "Chupacabra",
        "right_answer": 2
    },
    {
        "question": "Wie viele Tage hat ein Schaltjahr?",
        "answer_1": "364",
        "answer_2": "365",
        "answer_3": "366",
        "answer_4": "367",
        "right_answer": 3
    },
    {
        "question": "Welcher Planet ist der Sonne am nächsten?",
        "answer_1": "Venus",
        "answer_2": "Merkur",
        "answer_3": "Mars",
        "answer_4": "Erde",
        "right_answer": 2
    },
    {
        "question": "Wie lautet die Hauptstadt von Australien?",
        "answer_1": "Sydney",
        "answer_2": "Melbourne",
        "answer_3": "Perth",
        "answer_4": "Canberra",
        "right_answer": 4
    },
    {
        "question": "Welches chemische Element hat das Symbol 'O'?",
        "answer_1": "Gold",
        "answer_2": "Osmium",
        "answer_3": "Sauerstoff",
        "answer_4": "Silber",
        "right_answer": 3
    },
    {
        "question": "In welchem Jahr fiel die Berliner Mauer?",
        "answer_1": "1987",
        "answer_2": "1989",
        "answer_3": "1990",
        "answer_4": "1991",
        "right_answer": 2
    },
    {
        "question": "Wie viele Knochen hat ein erwachsener Mensch ungefähr?",
        "answer_1": "156",
        "answer_2": "206",
        "answer_3": "256",
        "answer_4": "306",
        "right_answer": 2
    },
    {
        "question": "Welches ist das größte Organ des menschlichen Körpers?",
        "answer_1": "Die Leber",
        "answer_2": "Das Gehirn",
        "answer_3": "Die Haut",
        "answer_4": "Die Lunge",
        "right_answer": 3
    },
    {
        "question": "In welchem Jahr starb der Dodo aus?",
        "answer_1": "1598",
        "answer_2": "1690",
        "answer_3": "1789",
        "answer_4": "1854",
        "right_answer": 2
    },
    {
        "question": "Welches Land hat die meisten natürlichen Seen weltweit?",
        "answer_1": "Finnland",
        "answer_2": "Russland",
        "answer_3": "Kanada",
        "answer_4": "Schweden",
        "right_answer": 3
    },
    {
        "question": "Wie heißt der tiefste bekannte Punkt der Weltmeere?",
        "answer_1": "Challengertief",
        "answer_2": "Kermadecgraben",
        "answer_3": "Sunda-Graben",
        "answer_4": "Puerto-Rico-Graben",
        "right_answer": 1
    }
];

let question;
let rightQuestions = 0;
let currentQuestion = 0;
let AUDIO_SUCCESS = new Audio('./assets/sounds/right.wav');
let AUDIO_FAIL = new Audio('./assets/sounds/wrong.wav');
AUDIO_SUCCESS.volume = 0.5;
AUDIO_FAIL.volume = 0.5;

function init() {
    document.getElementById('arrayLength').innerHTML = `${questions.length}`
    showQuestion();
}

function showQuestion() {
    if (gameIsOver()) {
        showEndScreen();
    } else {
        updateProgressBar();
        updateToNextQuestion();
    }
}

function gameIsOver() {
    return currentQuestion >= questions.length
}

function showEndScreen() {
    document.getElementById('endScreen').style = '';
    document.getElementById('cardBody').style = 'display: none';
    document.getElementById('progressBar').style = 'display: none';
    document.getElementById('quizCover').src = "./assets/img/EndScreen_Cover.jpg";
    document.getElementById('amountOfQuestions').innerHTML = questions.length;
    document.getElementById('amountOfRightQuestions').innerHTML = rightQuestions;
}

function updateProgressBar() {
    let percent = currentQuestion / questions.length;
    percent = Math.round(percent * 100);

    document.getElementById('progressBar').innerHTML = `${percent} %`;
    document.getElementById('progressBar').style.width = `${percent}%`;
}

function updateToNextQuestion() {
    let question = questions[currentQuestion];

    document.getElementById('arrayIdex').innerHTML = currentQuestion + 1;
    document.getElementById('questionText').innerHTML = question['question'];
    document.getElementById('answer_1').innerHTML = question['answer_1'];
    document.getElementById('answer_2').innerHTML = question['answer_2'];
    document.getElementById('answer_3').innerHTML = question['answer_3'];
    document.getElementById('answer_4').innerHTML = question['answer_4'];
}

function answer(selction) {
    let question = questions[currentQuestion];
    let selctedQuestionNumber = selction.slice(-1);
    let idOfRightAnswer = `answer_${question['right_answer']}`;

    if (rightAnswerSelected(selctedQuestionNumber, question)) {
        document.getElementById(selction).parentNode.classList.add('bg-success');
        AUDIO_SUCCESS.play();
        rightQuestions++;
    } else {
        document.getElementById(selction).parentNode.classList.add('bg-danger');
        document.getElementById(idOfRightAnswer).parentNode.classList.add('bg-success');
        AUDIO_FAIL.play();
    }
    document.getElementById('nextButton').disabled = false;
}

function rightAnswerSelected(selctedQuestionNumber, question) {
    return selctedQuestionNumber == question['right_answer'];
}


function nextQuestion() {
    currentQuestion++;

    document.getElementById('nextButton').disabled = true;
    resetAnswerButtons();
    showQuestion();
}

function resetAnswerButtons() {
    document.getElementById('answer_1').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_1').parentNode.classList.remove('bg-success');
    document.getElementById('answer_2').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_2').parentNode.classList.remove('bg-success');
    document.getElementById('answer_3').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_3').parentNode.classList.remove('bg-success');
    document.getElementById('answer_4').parentNode.classList.remove('bg-danger');
    document.getElementById('answer_4').parentNode.classList.remove('bg-success');
}

