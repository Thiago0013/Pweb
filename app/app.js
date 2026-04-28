import TarefaRepository from "../repositories/tarefaRepository.js";
import TarefaService from "../services/TarefaService.js";
import readline from 'node:readline/promises';
import {stdin as input, stdout as output} from 'node:process';

const rl = readline.createInterface({ input, output });
const repo = new TarefaRepository();
const tarefaService = new TarefaService(repo);

async function perguntar(texto) {
    return await rl.question(texto);
}

function painel(){
    console.log("====GERENCIADOR DE TAREFAS====");
    console.log("1 - Adicionar Tarefa");
    console.log("2 - Concluir Tarefa");
    console.log("3 - Ver Tarefas Concluidas");
    console.log("4 - Ver Tarefas");
    console.log("5 - Excluir Tarefas");
    console.log("6 - Sair do gerencaidor de tarefas")
    console.log("==============================")
}

function apresentarTarefa(tarefa){
    console.log("TAREFA ID: " + tarefa.getId());
    console.log("TITULO: " + tarefa.getTitle());
    console.log("DESCRIÇÃO: " + tarefa.getDescription());
    console.log("STATUS: " + tarefa.getStatus());
    console.log("==================")
}

function mostrarTarefas(){
    const tarefas = tarefaService.getAllTarefa();
    if(tarefas.length === 0){
        console.log("Tarefas vazias!");
        return false;
    }

    console.log("=====Tarefas=====");
    tarefas.forEach(tarefa => {
        apresentarTarefa(tarefa);
    })
    return true;
}

function mostrarTarefasConcluidas(){
    const tarefas = tarefaService.getAllTarefa();

    return tarefas.filter(tarefa => tarefa.status === "concluido");
}

async function iniciarSistema() {
    let tarefa = null;
    let id = null;
    let continuar = true;
    do{
        painel();
        const opc = Number(await perguntar("Digite a opção: "));

        switch (opc){
            case 1:
                const title = await perguntar("Digite o titulo da tarefa: ");
                const description = await perguntar("Digite a descrição da tarefa: ");

                tarefa = tarefaService.createTarefa(title, description);

                console.log("Tarefa criada com sucesso!");
                console.log("Titulo: " + tarefa.getTitle());
                console.log("Description: " + tarefa.getDescription());
                break;
            case 2:
                if(!mostrarTarefas()){
                    continue
                }
                id = Number(await perguntar("Digite o id da tarefa que deseja concluir: "))

                tarefa = tarefaService.concluirTarefa(id);
                console.log("Tarefa concluida!")
                apresentarTarefa(tarefa);
                break;
            case 3:
                const tarefasConcluidas = mostrarTarefasConcluidas();
                if(tarefasConcluidas.length === 0){
                    console.log("Lista de tarefas vazia!");
                    continue;
                }
                tarefasConcluidas.forEach(tarefa => apresentarTarefa(tarefa));
                break;
            case 4:
                mostrarTarefas();
                break;
            case 5:
                if(!mostrarTarefas()){
                    continue
                }
                id = Number(await perguntar("Digite o id da tarefa que deseja concluir: "))

                if(tarefaService.excluirTarefa(id)){
                    console.log("Tarefa excluida com sucesso!");
                } else {
                    console.log("Falha ao excluir tarefa");
                }
                break;

            case 6:
                console.log("Saindo do sistema...")
                continuar = false
                break;
            default:
                console.log("Digite um numero do painel")
        }
    } while (continuar)

    rl.close();
}

iniciarSistema();