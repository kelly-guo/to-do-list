import { project, Project } from "./project.js";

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

        newProj = new Project(name);
        this.projects.push(newProj);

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
        
    }
    
    removeTodo(projectId,todoData){

    }

    toggleTodo(projectId,todoData){
        
    }

    updateTodo(projectId,todoData,changes){
        
    }


}