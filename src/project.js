export class Project {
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

    removeTodo(id) {
        const index = this.todos.findIndex(t => t.id === id);
        if (index !== -1) this.todos.splice(index, 1);
    }

    getTodo(id) {
        return this.todos.find(t => t.id === id);
    }
   
    update(changes){
        Object.assign(this,changes)
    }


}