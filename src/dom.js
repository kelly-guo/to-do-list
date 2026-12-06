import { format, parseISO, isValid } from "date-fns";
import { store } from "./store.js";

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
    const li = document.querySelector("li")
}