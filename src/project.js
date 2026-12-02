export class project {
    constructor(name){
        this.id=crypto.randomUUID();
        this.name=name;
        this.todos= [];
    }

    constructor(name,todos,id){
        this.id=id;
        this.name=name;
        this.todos= todos;
    }

    addTodo(todo){
        this.todos.push(todo);
    }

    removeTodo(id){
        this.todos.splice(id,1);

    }

    getTodo(id){
        return this.todos[id];
    }
}