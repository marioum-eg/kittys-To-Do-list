let title = document.getElementById("title");
let input = document.getElementById("enterTask");
let button = document.getElementById("addBtn");
let message = document.getElementById("message");
let taskCount = document.getElementById("taskCount");
let list = document.getElementById("taskList");
console.log(button);
console.log(list);
console.log(title);

let count = 0;

button.addEventListener("click" ,function() {
    if(input.value === ""){
        message.textContent = "Please Enter a New Task";
        return;
    }
        
    let li = document.createElement("li");

    let taskSpan = document.createElement("span");
    taskSpan.textContent = input.value;
    let noteInput = document.createElement("input");
    noteInput.type = "text";
    noteInput.placeholder = "Add Note";
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    li.appendChild(taskSpan);
    li.appendChild(noteInput);
    li.appendChild(deleteBtn);
    list.appendChild(li);
    

    message.textContent = "Task Added Succesfully";
    count++;
    taskCount.textContent = count;
    input.value = "";

    deleteBtn.addEventListener("click" ,function(){
        li.remove();
        count--;
        taskCount.textContent = count;
        message.textContent = "Task Deleted";
    })
})