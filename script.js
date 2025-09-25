function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add Task
const taskForm = document.getElementById("task-form");
if (taskForm) {
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const subject = document.getElementById("subject").value;
    const date = document.getElementById("date").value;
    const priority = document.getElementById("priority").value;

    const tasks = getTasks();
    tasks.push({ title, subject, date, priority, completed: false });
    saveTasks(tasks);
    taskForm.reset();
    renderTasks();
  });
}

// Render All Tasks
function renderTasks() {
  const taskList = document.getElementById("task-list");
  if (!taskList) return;

  const tasks = getTasks();
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong> (${task.subject}) - ${task.date} 
        <span class="badge bg-${task.priority === "High" ? "danger" : task.priority === "Medium" ? "warning text-dark" : "success"}">${task.priority}</span>
      </div>
      <div>
        <button class="btn btn-sm btn-outline-success me-2" onclick="toggleComplete(${index})">✔</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${index})">❌</button>
      </div>
    `;
    taskList.appendChild(li);
  });
}

// Toggle completion
function toggleComplete(index) {
  const tasks = getTasks();
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  renderTasks();
}

// Delete task
function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

// Dashboard Stats
function renderStats() {
  const total = document.getElementById("total-tasks");
  const completed = document.getElementById("completed-tasks");
  const todayList = document.getElementById("today-task-list");
  const todayDate = document.getElementById("today-date");

  if (!total) return;

  const tasks = getTasks();
  total.textContent = tasks.length;
  completed.textContent = tasks.filter(t => t.completed).length;

  if (todayDate) {
    const today = new Date().toISOString().split("T")[0];
    todayDate.textContent = today;
  }

  if (todayList) {
    todayList.innerHTML = "";
    const today = new Date().toISOString().split("T")[0];
    tasks.filter(t => t.date === today).forEach(task => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = `${task.title} (${task.subject})`;
      todayList.appendChild(li);
    });
  }
}

// Timeline
function renderTimeline() {
  const timelineList = document.getElementById("timeline-list");
  if (!timelineList) return;

  const tasks = getTasks();
  tasks.sort((a, b) => new Date(a.date) - new Date(b.date));

  timelineList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${task.date}: ${task.title} (${task.subject}) [${task.priority}]`;
    timelineList.appendChild(li);
  });
}

const progressBar = document.getElementById("progress-bar");
if (progressBar) {
  const totalTasks = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const percent = totalTasks > 0 ? Math.round((done / totalTasks) * 100) : 0;
  progressBar.style.width = percent + "%";
  progressBar.textContent = percent + "%";
}


// Initial Load
renderTasks();
renderStats();
renderTimeline();
