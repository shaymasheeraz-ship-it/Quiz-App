var questions = [
    {
        ques: "Q1: What is the capital of France?",
        opt1: "Berlin",
        opt2: "Madrid",
        opt3: "Paris",
        opt4: "Rome",
        answer: "opt3" ,
   },

  { 
    ques: "Q2: What is the largest planet in our solar system?",
    opt1: "Earth",
    opt2: "Jupiter",
    opt3: "Mars",
    opt4: "Saturn",
    answer: "opt2"
  },

   {
       ques: "Q3: What is the chemical symbol for gold?",
       opt1: "Au",
       opt2: "Ag",
       opt3: "Fe",
       opt4: "Hg",
       answer: "opt1"
   },
   
   {
    ques: "Q4: What is the smallest prime number?",   
    opt1: "0",
    opt2: "1",
    opt3: "2",
    opt4: "3",
    answer: "opt3"
   },

   {
    ques: "Q5: What is the largest ocean on Earth?",
    opt1: "Atlantic Ocean",
    opt2: "Indian Ocean",
    opt3: "Arctic Ocean",
    opt4: "Pacific Ocean",
    answer: "opt4"
   },

   {
    ques: "Q6: What is the currency of Japan?",
    opt1: "Yen",
    opt2: "Dollar",
    opt3: "Euro",
    opt4: "Pound",
    answer: "opt1"
   },

   {
    ques: "Q7: What is the name of the tallest mountain in the world?",
    opt1: "K2",
    opt2: "Mount Everest",
    opt3: "Kangchenjunga",
    opt4: "Lhotse",
    answer: "opt2"
   },

   {
    ques: "Q8: What is the most widely spoken language in the world?",
    opt1: "English",
    opt2: "Spanish",
    opt3: "Mandarin",
    opt4: "French",
    answer: "opt3"
   },

   {
    ques: "Q9: What does DNA stand for?",
    opt1: "Deoxyribonucleic Acid",
    opt2: "Ribonucleic Acid",
    opt3: "Deoxyribose Nucleic Acid",
    opt4: "Nucleic Acid",
    answer: "opt1"
   },

   {
     ques: "Q10: What is the largest organ in the human body?",
     opt1: "Heart",
     opt2: "Liver",
     opt3: "Skin",
     opt4: "Lungs",
     answer: "opt3"
   },
   ]


var index = 0;
var score = 0;


function renderQuiz() {

var quizContainer = document.getElementById("quizContainer");
var option = document.getElementsByName("option");

if (index > 0) {
  var isChecked = false;

  for (var i = 0; i < option.length; i++) {
    if (option[i].checked) {
      isChecked = true;
      if (option[i].value === questions[index-1].answer) {
        score++;
      }
    }
  }

  if (!isChecked) {
    alert("Please select an option first!");
  }
}



if(!questions[index]){
  quizContainer.innerHTML = `<h2 class="text-center">Your Score is ${score} out of ${questions.length}</h2>`;
  return;
}

quizContainer.innerHTML = `
<p class="fw-bold fs-5">${questions[index].ques}</p>


        <label class="border-bottom p-2"><input type="radio" name="option" value="opt1">${questions[index].opt1}</label>
<label class="border-bottom p-2"><input type="radio" name="option" value="opt2">${questions[index].opt2}</label>
<label class="border-bottom p-2"><input type="radio" name="option" value="opt3">${questions[index].opt3}</label>
<label class="border-bottom p-2"><input type="radio" name="option" value="opt4">${questions[index].opt4}</label>

        <button id="nextBtn" class="btn btn-secondary mt-3" onclick="renderQuiz()">Next</button>`

        if(index === questions.length-1){
            document.getElementById("nextBtn").innerText = "Submit";
        }
        //         if(index-1 === questions.length-1){
        //     document.getElementById("nextBtn").innerText = "Previous";
        // }


index++;
}
renderQuiz()
