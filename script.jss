let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(filter="all"){

taskList.innerHTML="";

let filtered = tasks.filter(task=>{

if(filter==="active") return !task.completed;
if(filter==="completed") return task.completed;

return true;

});

filtered.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){
li.classList.add("completed");
}

li.innerHTML=`
<div>
<h4>${task.text}</h4>
<p>Priority: ${task.priority}</p>
<p>Due: ${task.date || "No Date"}</p>
</div>

<div class="actions">

<i class="fa-solid fa-check" onclick="toggleTask(${index})"></i>

<i class="fa-solid fa-pen" onclick="editTask(${index})"></i>

<i class="fa-solid fa-trash" onclick="deleteTask(${index})"></i>

</div>
`;

taskList.appendChild(li);

});

count.textContent=tasks.length;

saveTasks();
}

document.getElementById("addBtn").addEventListener("click",()=>{

const text=taskInput.value.trim();

if(text===""){
alert("Enter task");
return;
}

tasks.push({
text:text,
priority:priority.value,
date:dueDate.value,
completed:false
});

taskInput.value="";
dueDate.value="";

renderTasks();
});

function deleteTask(index){
tasks.splice(index,1);
renderTasks();
}

function toggleTask(index){
tasks[index].completed=!tasks[index].completed;
renderTasks();
}

function editTask(index){

let newTask=prompt("Edit Task",tasks[index].text);

if(newTask){
tasks[index].text=newTask;
renderTasks();
}
}

document.querySelectorAll(".filter").forEach(btn=>{

btn.addEventListener("click",()=>{

document
.querySelectorAll(".filter")
.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

renderTasks(btn.dataset.filter);

});
});

document
.getElementById("searchTask")
.addEventListener("keyup",(e)=>{

let value=e.target.value.toLowerCase();

document.querySelectorAll("#taskList li").forEach(li=>{

li.style.display=
li.innerText.toLowerCase().includes(value)
? "flex"
: "none";

});

});

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

renderTasks();