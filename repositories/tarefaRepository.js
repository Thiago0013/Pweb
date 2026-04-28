class TarefaRepository{
    constructor() {
        this.tarefas = [];
        this.lastId = 0;
    }

    create(tarefa){
        this.lastId++;
        tarefa.setId(this.lastId)

        this.tarefas.push(tarefa);
        return tarefa;
    }

    remove(id){
        const index = this.tarefas.findIndex(t => t.id === id);

        if(index !== -1){
            this.tarefas.splice(index, 1)
            return true;
        }
        return false;
    }

    updateStatus(id, status){
        const tarefa = this.findById(id);

        if(tarefa){
            tarefa.setStatus(status);
            return tarefa;
        }
        return null;
    }

    findAll(){
        return this.tarefas;
    }

    tarefaSize(){
        return this.tarefas.length;
    }

    findById(id){
        return this.tarefas.find(t => t.id === id);
    }
}

export default TarefaRepository;