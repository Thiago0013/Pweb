class Tarefa{
    constructor(id, title, description, status) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
    }

    setId(id){
        this.id = id;
    }

    getId(){
        return this.id;
    }

    setTitle(title){
        this.title = title;
    }

    getTitle(){
        return this.title;
    }

    setDescription(description){
        this.description = description
    }

    getDescription(){
        return this.description;
    }

    setStatus(status){
        this.status = status;
    }

    getStatus(){
        return this.status
    }
}

export default Tarefa;