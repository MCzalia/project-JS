// PART 1
function showWelcome(){
    let studentName = document.getElementById("studentName").value;
    let courseName = document.getElementById("courseName").value;

    let message = `Welcome ${studentName} to the ${courseName} course.`;

    console.log(message); // console output
    document.getElementById("welcomeMsg").innerText = message; // page output
}
// PART 2
function changeText(){
    document.getElementById("heading").innerText =
    "JavaScript is controlling this page!";
}

// PART 3
document.addEventListener("DOMContentLoaded", function(){

    document.getElementById("clickBtn").addEventListener("click", function(){
        document.getElementById("message").innerText =
        "You clicked the button!";
    });

});

// PART 4
function calculator(){
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);

    let add = n1 + n2;
    let sub = n1 - n2;
    let mult = n1 * n2;
    let div = n2 !== 0 ? n1 / n2 : "Cannot divide by 0";

    document.getElementById("result").innerHTML =
    `Addition: ${add} <br>
     Subtraction: ${sub} <br>
     Multiplication: ${mult} <br>
     Division: ${div}`;
}

// PART 5
function addTask(){
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if(taskText === "") return;

    let li = document.createElement("li");
    li.textContent = taskText;

    // mark complete
    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    // remove task
    li.addEventListener("dblclick", function(){
        li.remove();
    });

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}