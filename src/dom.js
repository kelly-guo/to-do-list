import { format, parseISO, isValid } from "date-fns";
import { store } from "./store.js";
import { project } from "./project.js";

const projectForm = document.querySelector("#project-form")
const projectList = document.querySelector("#project-list")
const projectTitle = document.querySelector("#project-title")
const todoList = document.querySelector("#todo-list")
const addTodoBtn   = document.querySelector("#add-todo-btn");
const dialog       = document.querySelector("#todo-dialog");
const todoForm     = document.querySelector("#todo-form");
const cancelBtn    = document.querySelector("#cancel-btn");

// UI-only state: which todos are expanded (survives re-renders, isn't saved)
const expandedIds = new Set();

// ---------- rendering ----------
function render() {
    renderProjects();
    renderTodos();
}

function renderProjects() {
    projectList.textContent="";

    store.getProjects().forEach((project,index) => {

        const li = document.createElement("li");
        li.dataset.id=project.id
        li.classList.add("project-item");
        if (project.id===store.currentProjectId) li.classList.add("active")
        
        const name=document.createElement("span");
        name.classList.add("project-name")
        name.textContent=project.name
        li.append(name)

        if (index!==0){
            const deleteButton = document.createElement("button")
            deleteButton.classList.add("delete-project")
            deleteButton.textContent="x"
            li.append(deleteButton)

        }

        projectList.append(li)
        
    });

    

}

function renderTodos(){
    todoList.textContent = "";

    const project = store.getCurrentProject()
    projectTitle.textContent=project.name;

    if (project.todos.length===0){
        const empty = document.createElement("li")
        empty.classList.add("empty")
        empty.textContent="Nothing here yet"
        todoList.append(empty)
        return;
    }

    for (const todo of project.todos){
        todoList.append(createTodoElement(todo));
    }
}

function createTodoElement(todo) {
    
    const li = document.createElement("li")
    li.classList.add("todo",`priority-${todo.priority}`)
    if (todo.completed) li.classList.add("completed")
    li.dataset.id=todo.id


    //collapsed
    const row = document.createElement("div")
    row.classList.add("todo-row")

    const check = document.createElement("input")
    check.type="checkbox"
    check.classList.add("todo-check")
    check.checked=todo.complete

    const title = document.createElement("span")
    title.textContent=todo.title
    title.classList.add("todo-title")

    const due = document.createElement("span")
    due.textContent=formatDate(todo.dueDate)
    due.classList.add("todo-due")

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent="x"
    deleteBtn.type="button"
    deleteBtn.classList.add("delete-todo")
    
    row.append(check,title,due,deleteBtn)
    li.append(row)

    //expanded
    if (expandedIds.has(todo.id)){
        const details = document.createElement("div")
        details.classList.add("todo-details")

        const description = document.createElement("p")
        description.textContent = todo.description || "No description"

        const notes = document.createElement("p")
        notes.classList.add("todo-notes")
        notes.textContent = todo.notes ? `Notes: ${todo.notes}` : "No notes"

        const editBtn = document.createElement("button")
        editBtn.type="button"
        editBtn.classList.add("edit-todo")
        editBtn.textContent="Edit"

        .append(details,description,notes,editBtn)
        li.append(details)

        
    }

    return li;



}

function formatDate(date){

    if (!date) return "No date"
    const day = parseISO(date)
    if (!isValid(day)) return "No date"
    return format(day, "MMM d")

}

function openTodoForm(todo = null){
    const select = todoForm.elements.projectId
    select.textContent=""

    for (const project of store.getProjects()){
        const option = document.createElement("option")
        option.value=project.id
        option.textContent=project.name
        select.append(option)
    }

    if (todo){
        todoForm.elements.id.value=todo.id
        todoForm.elements.title.value       = todo.title;
        todoForm.elements.description.value = todo.description;
        todoForm.elements.notes.value       = todo.notes;
        todoForm.elements.dueDate.value     = todo.dueDate;
        todoForm.elements.priority.value    = todo.priority;
        select.value                        = store.currentProjectId;
    } else {
        todoForm.reset()
        select.value = store.currentProjectId
    }

    dialog.showModal();
}

function bindEvents(){
    projectList.addEventListener("click", (e) =>{
        const item = e.target.closest(".project-item")
        if (!item) return
        const id = item.dataset.id

        if (e.target.matches(".delete-project")) {
            store.removeProject(id)
        } else {
            store.setCurrentProject(id);
        }

        render();
    })


projectForm.addEventListener("submit", (e) =>{
    e.preventDefault()
    const name = new FormData(projectForm).get("name").trim()
    if (!name) return
    const project = store.addProject(name)
    store.setCurrentProject(project.id)
    projectForm.reset()
    render();
});

todoList.addEventListener("click",(e) =>{
    const item = e.target.closest(".todo")
    if (!item) return
    const id = item.dataset.id
    const projectId = store.currentProjectId

    if (e.target.matches(".todo-check")){
        store.toggleTodo(projectId,id)
        
    } else if (e.target.matches(".delete-todo")) {
        store.removeTodo(projectId, id);
        expandedIds.delete(id);
    } else if (e.target.matches(".edit-todo")) {
        openTodoForm(store.getCurrentProject().getTodo(id));
        return;                              // nothing to re-render yet
    } else {
        expandedIds.has(id) ? expandedIds.delete(id) : expandedIds.add(id);
    }
    render();
})

addTodoBtn.addEventListener("click", () => openTodoForm())
cancelBtn.addEventListener("click", () =>dialog.close())

todoForm.addEventListener("submit", (e) => {

    e.preventDefault();
    const data = Object.fromEntries(new FormData(todoForm))
    data = {id,title,description,notes,dueDate,priority,projectId}

    if (data.id) {
        store.updateTodo(data.projectId,data.id,data);
    } else {
        store.addTodo(data.projectId, data)
    }

    dialog.close()
    render()



});

}

export function initDom() { 
    bindEvents();
    render();
}