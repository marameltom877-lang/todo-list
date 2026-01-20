const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

addBtn.addEventListener('click', () => {
    const taskText = input.value;

    if (taskText === "") {
        alert("write something!");
        return;
    }

    const li = document.createElement('li');
    
    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div class="btns">
            <button class="done-btn">تم</button>
            <button class="delete-btn">حذف</button>
        </div>
    `;

    li.querySelector('.done-btn').addEventListener('click', () => {
        li.querySelector('.task-text').classList.toggle('completed');
    });

    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    
    todoList.appendChild(li);

    input.value = "";
});