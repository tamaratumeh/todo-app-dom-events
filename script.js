const taskform = document.getElementById('task-form')
const Inputtask = document.getElementById('task-input')
const addtask = document.getElementById('add-btn')
const listcontainer = document.getElementById('task-container')

function handelSubmint(e) {
    e.preventDefault();
    const taskObj = capturInputValues()

    if (taskObj.input === "") {
        return
    }
    const id = Math.random();

    const { taskEl, checkbox, taskinput } = creatTaskElement(id, taskObj.input);

    listcontainer.append(taskEl)

    Inputtask.value = "";

    compleTetask(checkbox, taskinput);
    saveToStorage(id, taskObj.input)
}

taskform.addEventListener('submit', handelSubmint)

function creatTaskElement(id, input) {
    const taskEl = document.createElement('li');
    taskEl.classList.add('task-item');
    taskEl.setAttribute('id', `task-item-${id}`);
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.name = 'task-done';
    const taskinput = document.createElement('p');
    taskinput.classList.add('text');
    taskinput.textContent = input;
    const deletebut = document.createElement('button');
    deletebut.classList.add('delete-btn');
    deletebut.dataset.taskid = id; // data-taskid
    deletebut.textContent = "delete button";
    taskEl.append(checkbox, taskinput, deletebut);
    return { taskEl, checkbox, taskinput };
}

function capturInputValues() {
    return { input: Inputtask.value.trim() };
}


const inputs = document.querySelectorAll('input')
for (let input of inputs) {
    input.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            handelSubmint(e)
        }

    })
}
function compleTetask(checkbox, taskinput) {
    checkbox.addEventListener('click', () => {
        taskinput.classList.toggle('completed', checkbox.checked);
    });
}
listcontainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('delete-btn')) {
        const listid = e.target.getAttribute('data-taskid')
        const taskEltoberemove = document.getElementById(`task-item-${listid}`).remove()
        removefromStorage(listid)
    }
})

function saveToStorage(id, input) {
    const storedlist = localStorage.getItem('tasks')
    const parsedlist = JSON.parse(storedlist) || []
    parsedlist.push({ id, input })
    const stringifiedList = JSON.stringify(parsedlist)
    localStorage.setItem('tasks', stringifiedList)
}

function removefromStorage(id) {
    const storedlist = localStorage.getItem('tasks')
    const parsedlist = JSON.parse(storedlist) || []
    const filteredlist = parsedlist.filter(item => item.id != id)
    const listtobestored = JSON.stringify(filteredlist)
    localStorage.setItem('tasks', listtobestored)
}

document.addEventListener('DOMContentLoaded', e => {
    const storedList = localStorage.getItem('tasks')
    const parsedList = JSON.parse(storedList) || []

    parsedList.forEach(item => {
        const { taskEl, checkbox, taskinput } = creatTaskElement(item.id, item.input)
        listcontainer.append(taskEl)
        compleTetask(checkbox, taskinput)
    })
})

