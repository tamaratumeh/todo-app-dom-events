const taskform = document.getElementById('task-form')
const Inputtask = document.getElementById('task-input')
const addtask = document.getElementById('add-btn')
const listcontainer = document.getElementById('task-container')

function handelSubmint(e) {
    e.preventDefault();
    const input = Inputtask.value.trim()
    if (input === "") return;

    const taskEl = document.createElement('li')
    taskEl.classList.add('task-item')
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const taskinput = document.createElement('p')
    taskinput.classList.add('text')
    taskinput.textContent = input;
    const deletebut = document.createElement('button');
    deletebut.classList.add('delete-btn')
    deletebut.textContent = "delete button";

    taskEl.append(checkbox, taskinput, deletebut)
    listcontainer.append(taskEl)

    checkbox.addEventListener('click', () => {
    taskinput.classList.toggle('completed', checkbox.checked);
});

    Inputtask.value = "";
}
taskform.addEventListener('submit', handelSubmint)

const inputs = document.querySelectorAll('input')
for (let input of inputs) {
    input.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            handelSubmint(e)
        }

    })
}
listcontainer.addEventListener('click', function(e){
if (e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
}
})