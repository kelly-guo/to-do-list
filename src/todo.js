export class Todo {
    constructor({ title, description = "", dueDate = "", priority = "low",
              notes = "", id = crypto.randomUUID(), completed = false }) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.notes = notes;
    this.id = id;
    this.completed = completed;
}

     toggleComplete(){
        this.completed=!this.completed;
    }

    setPriority(p){
        this.priority=p;
    }
}