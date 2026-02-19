import * as fs from 'fs';
import * as path from 'path';
import readlineSync from 'readline-sync';
import chalk from 'chalk';

interface Task {
  id: number;
  title: string;
  done: boolean;
}

// Caminho do arquivo JSON
const filePath = path.join(__dirname, '../data/tasks.json');

// Função para ler tarefas
function readTasks(): Task[] {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

// Função para salvar tarefas
function saveTasks(tasks: Task[]) {
  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
}

// Adicionar tarefa
function addTask() {
  const title = readlineSync.question('Digite a tarefa: ');
  const tasks = readTasks();
  const newTask: Task = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    done: false,
  };
  tasks.push(newTask);
  saveTasks(tasks);
  console.log(chalk.green('Tarefa adicionada com sucesso!'));
}

// Listar tarefas
function listTasks() {
  const tasks = readTasks();
  if (tasks.length === 0) {
    console.log(chalk.yellow('Nenhuma tarefa encontrada.'));
    return;
  }
  console.log(chalk.blue('=== Suas Tarefas ==='));
  tasks.forEach((task) => {
    const status = task.done ? chalk.green('[✓]') : chalk.red('[ ]');
    console.log(`${status} ${task.id} - ${task.title}`);
  });
}

// Remover tarefa
function removeTask() {
  const id = readlineSync.questionInt('Digite o ID da tarefa para remover: ');
  let tasks = readTasks();
  const initialLength = tasks.length;
  tasks = tasks.filter(task => task.id !== id);
  if (tasks.length === initialLength) {
    console.log(chalk.red('ID não encontrado.'));
    return;
  }
  saveTasks(tasks);
  console.log(chalk.green('Tarefa removida com sucesso!'));
}

// Marcar como feita
function completeTask() {
  const id = readlineSync.questionInt('Digite o ID da tarefa para marcar como feita: ');
  const tasks = readTasks();
  const task = tasks.find(t => t.id === id);
  if (!task) {
    console.log(chalk.red('ID não encontrado.'));
    return;
  }
  task.done = true;
  saveTasks(tasks);
  console.log(chalk.green('Tarefa marcada como feita!'));
}

// Menu principal
function mainMenu() {
  console.log(chalk.cyan('\n=== Gerenciador de Tarefas ==='));
  console.log('1 - Listar tarefas');
  console.log('2 - Adicionar tarefa');
  console.log('3 - Remover tarefa');
  console.log('4 - Marcar tarefa como feita');
  console.log('0 - Sair');

  const choice = readlineSync.questionInt('Escolha uma opcao: ');

  switch (choice) {
    case 1:
      listTasks();
      break;
    case 2:
      addTask();
      break;
    case 3:
      removeTask();
      break;
    case 4:
      completeTask();
      break;
    case 0:
      console.log(chalk.magenta('Saindo...'));
      process.exit(0);
    default:
      console.log(chalk.red('Opção inválida!'));
  }

  mainMenu(); // Loop do menu
}

// Inicia o app
mainMenu();
