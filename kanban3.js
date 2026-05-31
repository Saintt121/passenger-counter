const input = document.getElementById('input');
const addBtn = document.getElementById('addBtn');
const tasks = document.querySelector('#todo .tasks');
let draggedTask = null;


addBtn.addEventListener('click', () => {
    const inputText = input.value.trim();
    if(inputText === '') {
        alert('Please enter Task');
    } else {
        addTask(inputText);
    }
    input.value = '';
});

function addTask(inputText) {
    const taskItem = document.createElement('li');
    taskItem.addEventListener('dragstart', () => {
        draggedTask = taskItem;
    })
    taskItem.addEventListener('dragend', () => {
        draggedTask = null;
    })
    taskItem.textContent = inputText;
    taskItem.classList.add('task-item');
    taskItem.setAttribute("draggable", "true");
    tasks.appendChild(taskItem);

    //Delete Button
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', () => {
        taskItem.remove();
    })
    taskItem.appendChild(deleteBtn);
    
}


/*document.addEventListener('dragstart', () => {
    draggedTask = null;
    draggedTask = tasks;
    columns = document.querySelectorAll('column');
    columns.forEach(column => {
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
        } )
        document.addEventListener('drop', (e) => {
            column.appendChild(draggedTask);
        })
    });
})*/

const columns = document.querySelectorAll('.column');
columns.forEach(column => {
    column.addEventListener('dragover', (e) => {
        e.preventDefault();
    })
    column.addEventListener('drop', () => {
        const taskContainer = column.querySelector('.tasks');
        console.log(taskContainer);
        taskContainer.appendChild(draggedTask);
    })
})