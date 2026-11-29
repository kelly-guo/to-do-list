import { project, Project } from "./project.js";

class store {

    constructor(){
    this.projects=null
    this.currentId=null;

    project = new Project("default")

    this.projects.push(project)
    this.currentId=project.id;

    }
    

    addProject(name){

    }

    removeProject(name){

    }


}