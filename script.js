let flashcards = [
    {
        question: "What is Java?",
        answer: "Java is a high-level, object-oriented programming language."
    },
    {
        question: "What is HTML?",
        answer: "HTML is used to create the structure of web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is used to make web pages interactive."
    }
];

let currentCard = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentCard].question;

    document.getElementById("answer").innerText =
        flashcards[currentCard].answer;

    document.getElementById("answer").style.display = "none";
}

function showAnswer() {
    let answer = document.getElementById("answer");

    if (answer.style.display === "none") {
        answer.style.display = "block";
    } else {
        answer.style.display = "none";
    }
}

function nextCard() {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
}

function previousCard() {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
}

// ADD CARD
function addCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({
        question: question,
        answer: answer
    });

    currentCard = flashcards.length - 1;

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    displayCard();

    alert("Flashcard added successfully!");
}

// EDIT CARD
function editCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question === "" || answer === "") {
        alert("Enter new question and answer!");
        return;
    }

    flashcards[currentCard].question = question;
    flashcards[currentCard].answer = answer;

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    displayCard();

    alert("Flashcard updated successfully!");
}

// DELETE CARD
function deleteCard() {

    if (flashcards.length === 1) {
        alert("At least one flashcard must remain!");
        return;
    }

    flashcards.splice(currentCard, 1);

    if (currentCard >= flashcards.length) {
        currentCard = flashcards.length - 1;
    }

    displayCard();

    alert("Flashcard deleted successfully!");
}

// Start the app
displayCard();