const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
tasks.forEach(task => addTaskToDOM(task));
 
addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if(taskText === "") return;

  addTaskToDOM(taskText);
  tasks.push(taskText);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  taskInput.value = '';
});

taskInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') addBtn.click();
});

function addTaskToDOM(taskText) {
  const li = document.createElement('li');
  li.textContent = taskText;

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.addEventListener('click', () => {
    taskList.removeChild(li);
    tasks = tasks.filter(t => t !== taskText);
    localStorage.setItem('tasks', JSON.stringify(tasks));
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
}
