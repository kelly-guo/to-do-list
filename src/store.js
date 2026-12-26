import { Project } from "./project.js";
import { Todo } from "./todo.js";
import { save, load } from "./storage.js";

export class Store {

    constructor() {
    this.projects = load();
    if (this.projects.length === 0) {
        this.projects.push(new Project("Default"));
        save(this.projects);
    }
    this.currentProjectId = this.projects[0].id;
}

    

    addProject(name){

        const newProj = new Project(name);
        this.projects.push(newProj);
        save(this.projects)
        return newProj

    }

    findProject(id){
        return this.projects.find((p) => p.id === id);
    }

    removeProject(id) {
    if (this.projects[0].id === id) return; // keep the default
    this.projects = this.projects.filter(p => p.id !== id);
    if (this.currentProjectId === id) this.currentProjectId = this.projects[0].id;
    save(this.projects);
}

    getProjects(){
        return this.projects;
    }

    getCurrentProject(){
        return this.projects.find(p=>p.id === this.currentProjectId)
    }

    setCurrentProject(id) {
        this.currentProjectId=id
    }

    addTodo(projectId,todoData){

        const project= this.findProject(projectId)
        if (!project) return

        const {id, projectId: _ignored, ...rest} = todoData;

        const todo = new Todo(rest)
        project.addTodo(todo)
        save(this.projects)
        return todo;
        
    }
    
    removeTodo(projectId,todoId){
        const project = this.findProject(projectId)
        if (!project) return;
        project.removeTodo(todoId)
        save(this.projects)

    }

    toggleTodo(projectId,todoId){
        const todo = this.findProject(projectId)?.getTodo(todoId);
        if (!todo) return
        todo.toggleComplete()
        save(this.projects)
        
    }

    updateTodo(projectId,todoId,changes){
        const todo = this.findProject(projectId)?.getTodo(todoId);
        if (!todo) return

        todo.update(changes)
        save(this.projects)
        
    }


}
export const store = new Store();