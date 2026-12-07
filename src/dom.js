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

    store.getProjects().array.forEach((project,index) => {

        const li = document.querySelector("li");
        li.dataset.id=project.id
        li.classList.add("project-item");
        if (project.id===store.currentId) li.classList.add("active")
        
        const name=document.createElement("span");
        name.classList.add("project-name")
        name.textContent=project.name

        if (index!==0){
            const deleteButton = document.createElement("button")
            deleteButton.classList.add("delete-project")
            deleteButton.textContent="x"
            li.append(deleteButton)

        }

        projectList.append(li)
        
    });

    

}