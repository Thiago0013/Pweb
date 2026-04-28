import Tarefa from "../models/Tarefa.js";

class TarefaService{
    constructor(tarefaRepo) {
        this.tarefaRepo = tarefaRepo;
    }

    createTarefa(title, description){
        const tarefa = new Tarefa(null, title, description, "pendente");

        return this.tarefaRepo.create(tarefa);
    }


    getAllTarefa(){
        return this.tarefaRepo.findAll();
    }

    concluirTarefa(id){
        return this.tarefaRepo.updateStatus(id, "concluido");
    }

    excluirTarefa(id){
        return this.tarefaRepo.remove(id);
    }
}

export default TarefaService;