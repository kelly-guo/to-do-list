import { Project } from "./project.js";
import { Todo } from "./todo.js";

const STORAGE_KEY = "todoApp.projects";



    export function save (projects) {

        try {
            localStorage.setItem(STORAGE_KEY,JSON.stringify(projects))
        } catch (error) {

            return;

        }

    }

    export function load(){

        const raw = localStorage.getItem(STORAGE_KEY);

        if (raw===null) return [];

        try {
            const parsed = JSON.parse(raw);

            if (!Array.isArray(parsed)) return []

            return parsed.map(reviveProject);
        } catch (error) {
            return [];
        }

    }

    function reviveTodo(data){
        const todos = Array.isArray(data) ? data.todos.map(reviveTodo) : [];
        return new Project(data.name,todos,data.id)
        

    }

    function reviveProject(data){
        const todos = Array.isArray(data.todos) ? data.todos.map(reviveTodo) : [];
        return new Project(data.name,data.todos,data.id);
        
    }
