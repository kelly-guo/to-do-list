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

        newProj = new Project(name);
        this.projects.push(newProj);

    }

    removeProject(name){

        for (let i = 0; i<this.projects.length; i++){
            if (this.projects[i].name == name){
                this.projects.splice(i,1);
            }
        }

    }

    getProjects(){
        return this.projects;
    }

    getCurrentProject(){
        return projects[this.currentId];
    }


}