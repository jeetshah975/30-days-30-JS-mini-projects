const questions= [
    {
        question:"This is the first question",
        answers:[
            {
                text:"wrong_ans",correct:false
            },
            {
                text:"wrong_ans",correct:false
            },
             {
                text:"wrong_ans",correct:false
            },
             {
                text:"right_ans",correct:true
            },

        ]

    }, 
    {
        question:"This is the second question",
        answers:[
            {
                text:"correct_ans",correct:true
            },
            {
                text:"wrong_ans",correct:false
            },
             {
                text:"wrong_ans",correct:false
            },
             {
                text:"wrong_ans",correct:false
            },

        ]

    }, 
    {
        question:"This is the third question",
        answers:[
            {
                text:"wrong_ans",correct:false
            },
            {
                text:"wrong_ans",correct:false
            },
             {
                text:"wrong_ans",correct:false
            },
             {
                text:"right_ans",correct:true
            },

        ]

    }, 
    {
        question:"This is the fourth question",
        answers:[
            {
                text:"wrong_ans",correct:false
            },
            {
                text:"right_ans",correct:true
            },
             {
                text:"wrong_ans",correct:false
            },
             {
                text:"wrong_ans",correct:false
            },

        ]

    }, 
];


const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");


let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}
function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex+1;
    questionElement.innerHTML=questionNo + ". " +currentQuestion.question;

 
    currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML=answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if(answer.correct){
        button.dataset.correct=answer.correct;
    }
button.addEventListener("click",selectAnswer);

  });


}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn=e.target;
    const isCorrect=selectedBtn.dataset.correct==="true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
         score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct==="true"){
            button.classList.add("correct");

        }
    button.disabled=true;
    });
    nextButton.style.display="block";
}






function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
   nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
    


    
    
}
nextButton.addEventListener("click", () => {
    if (nextButton.innerHTML === "Play Again") {
        startQuiz();
        return;
    }

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showScore();
    }
});

startQuiz();