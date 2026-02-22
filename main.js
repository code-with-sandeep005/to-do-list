let todoList = document.getElementById('todo-list');
let addButton = document.getElementById('add-button');
let todoInput = document.getElementById('todo-input');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Page load par existing tasks show karo
tasks.forEach(task => createTaskElement(task));

addButton.addEventListener('click', addTodo);

function addTodo() {
    let todoText = todoInput.value.trim();
    if (todoText === '') return;

    tasks.push(todoText);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    createTaskElement(todoText);
    todoInput.value = '';
}

function createTaskElement(taskText) {
    let li = document.createElement('li');
    li.textContent = taskText;

    let delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';

    delBtn.addEventListener('click', function () {
        li.remove();
        tasks = tasks.filter(t => t !== taskText);
        localStorage.setItem('tasks', JSON.stringify(tasks));
    });

    li.appendChild(delBtn);
    todoList.appendChild(li);
}