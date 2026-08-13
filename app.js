const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasks = document.getElementById("list");

function createNewTask(task) {
  const li = document.createElement("li");
  const div = document.createElement("div");
  const span = document.createElement("span");
  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  li.dataset.id = task.id;
  span.textContent = task.text;

  if (task.completed == 1) {
    li.classList.add("done");
    checkbox.checked = true;
  }

  checkbox.addEventListener("change", () => {
    li.classList.toggle("done", checkbox.checked);

    fetch("api/updateTask.php", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: task.id,
        completed: checkbox.checked ? 1 : 0,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((err) => console.log(err));

    updateCounter();
  });

  li.addEventListener("dblclick", () => {
    let newTask = prompt('edit task: ', span.textContent);
    if(newTask === null) return;

    newTask = newTask.trim();
    if(!newTask) return;

    fetch('api/updateTask.php', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id: task.id,
        text: newTask
      })
    })
    .then(res => res.json())
    .then(data => {
      console.log('SERVER RESPONSE: ', data);
      
      if(data.success){
        span.textContent = newTask;
        console.log(newTask);
      }
    })
    .catch(error => console.log(error));
  });

  const delBtn = document.createElement("button");
  delBtn.classList.add("cancil");
  delBtn.textContent = "X";

  delBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    const id = Number(li.dataset.id);

    fetch(`api/deleteTask.php?id=${id}`)
      .then((res) => res.json())
      .then(() => {
        li.remove();
        updateCounter();
      })
      .catch((err) => console.log(err));
  });

  div.append(checkbox, span);
  li.append(div, delBtn);
  tasks.append(li);
}

addBtn.addEventListener("click", addNewTask);

function addNewTask() {
  let text = input.value;
  if (!text.trim()) return;

  fetch("api/addTask.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: text,
      completed: 0,
    }),
  })
    .then((res) => res.json())
    .then((task) => {
      console.log("saved:", task);

      createNewTask(task); // use returned data (with real id)
      updateCounter();
    })
    .catch((err) => console.log(err));

  input.focus();
  input.value = "";
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addNewTask();
  }
});

function updateCounter() {
  let all = document.querySelectorAll("li").length;
  let done = document.querySelectorAll("li.done").length;

  document.getElementById("counter").textContent = `${done} / ${all} completed`;
}

const reloadTasks = () => {
  fetch("api/getTasks.php")
    .then((res) => res.json())
    .then((data) => {
      console.log("DATA:", data);

      tasks.innerHTML = "";

      data.forEach(createNewTask);

      updateCounter();
    })
    .catch((err) => console.log(err));
};
reloadTasks();
