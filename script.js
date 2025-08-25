const inputTask = document.getElementById('toDoInput');
const listContainer = document.getElementById('toDoList');

inputTask.addEventListener('keydown', e => {
    if (e.key === 'Enter') addTask();
});

function addTask() {
    const value = inputTask.value.trim();
    if (!value) {
        alert('Please enter a task.');
        return;
    }
    const li = document.createElement('li');
    li.innerHTML = `
        <label class="checkbox-container">
            <input type="checkbox">
            <span>${value}</span>
        </label>
        <div class="task-actions">
            <button class="edit-task" style="margin-left:10px;">Edit</button>
            <span class="delete-task" style="cursor:pointer; color: red; font-size:1.5em; margin-left:10px;">&times;</span>
        </div>
        
    `;
    addLiListeners(li);
    listContainer.appendChild(li);
    inputTask.value = '';
    saveData();
}

function addLiListeners(li) {
    const checkbox = li.querySelector('input[type="checkbox"]');
    const deleteBtn = li.querySelector('.delete-task');
    const editBtn = li.querySelector('.edit-task');
    const spanText = li.querySelector('label span');

    checkbox.addEventListener('change', () => {
        li.classList.toggle('checked', checkbox.checked);
        saveData();
    });
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveData();
    });
    editBtn.addEventListener('click', () => {
        if (editBtn.textContent === 'Edit') {
            spanText.contentEditable = true;
            spanText.focus();
            editBtn.textContent = 'Save';
        } else {
            spanText.contentEditable = false;
            editBtn.textContent = 'Edit';
            saveData();
        }
    });
}

function saveData() {
    localStorage.setItem('data', listContainer.innerHTML);
}

function restoreTasks() {
    listContainer.innerHTML = localStorage.getItem('data') || '';
    listContainer.querySelectorAll('li').forEach(addLiListeners);
}

restoreTasks();