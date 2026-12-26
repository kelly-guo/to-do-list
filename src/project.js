export class Project {

    constructor(name,todos=[],id=crypto.randomUUID()){
        this.id=id;
        this.name=name;
        this.todos= todos;
    }

    addTodo(todo){
        this.todos.push(todo)
    }

    removeTodo(id) {
        const index = this.todos.findIndex(t => t.id === id);
        if (index !== -1) this.todos.splice(index, 1);
    }

    getTodo(id) {
        return this.todos.find(t => t.id === id);
    }
   
   


}