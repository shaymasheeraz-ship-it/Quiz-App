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

function startQuiz(){
  var newWindow = window.open("", "Quiz Window", "width=780,height=500,left=300,top=100");

  newWindow.document.write(`
    <html>
    <head>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet">
      <base href="${window.location.href}">
      <link rel="stylesheet" href="style.css">
      <title>Quiz Window</title>
    </head>
    <body>
      <div class="container">
        <h1>Quiz App</h1>
        <div id="quizContainer" class="card p-4"></div>
      </div>
    </body>
    </html>
  `);

  var index = 0;
  var score = 0;
  var quizContainer = newWindow.document.getElementById("quizContainer");

  function renderQuiz(){
    if(!questions[index]){
      quizContainer.innerHTML = `<h2>Your Score is ${score} out of ${questions.length}</h2>`;

      return;
    }
    quizContainer.innerHTML = `
      <p class="fw-bold fs-5">${questions[index].ques}</p>
      <label class="d-block border-bottom p-2"><input type="radio" name="option" value="opt1"> ${questions[index].opt1}</label>
      <label class="d-block border-bottom p-2"><input type="radio" name="option" value="opt2"> ${questions[index].opt2}</label>
      <label class="d-block border-bottom p-2"><input type="radio" name="option" value="opt3"> ${questions[index].opt3}</label>
      <label class="d-block border-bottom p-2"><input type="radio" name="option" value="opt4"> ${questions[index].opt4}</label>
      <button id="nextBtn" class="btn btn-secondary mt-3">Next</button>
      <div class="d-flex justify-content-center gap-3">
           <button id="backBtn" class="btn btn-info text-white mt-3">Back</button>
            <button id="homeBtn" class="btn btn-warning text-white mt-3">Home</button>
            </div>

      `
      newWindow.document.getElementById("homeBtn").onclick = function(){
        newWindow.close();
      };


        newWindow.document.getElementById("backBtn").onclick = function(){
      index--;
      renderQuiz();
    };

    if(index === questions.length-1){
      newWindow.document.getElementById("nextBtn").innerText = "Submit";
    }

    newWindow.document.getElementById("nextBtn").onclick = function(){
      var options = newWindow.document.getElementsByName("option");
      var isChecked = false;
      for(var i=0; i<options.length; i++){
        if(options[i].checked){
          isChecked = true;
          if(options[i].value === questions[index].answer){
            score++;
          }
        }
      }
      if(!isChecked){
        newWindow.alert("Please select an option first!");
        return;
      }
      index++;
      renderQuiz();
    };
  }

  renderQuiz();
}