import { Command } from 'commander';
import { TaskManager } from './taskManager';
import { TaskWithStatus } from './types';

const program = new Command();
const taskManager = new TaskManager(); // Uses default data path './data'

program
  .name('temporal-task-ticker')
  .description('CLI for managing temporal tasks with whimsical status classifications.')
  .version('1.0.0');

program
  .command('add <name> <dueDate> [description]')
  .description('Add a new temporal task. Due date format: YYYY-MM-DD.')
  .action((name: string, dueDate: string, description?: string) => {
    try {
      const task = taskManager.addTask(name, dueDate, description);
      console.log(`Task '${task.name}' (ID: ${task.id}) added successfully.`);
    } catch (error: any) {
      console.error(`Error adding task: ${error.message}`);
    }
  });

program
  .command('remove <id>')
  .description('Remove a task by its ID.')
  .action((id: string) => {
    if (taskManager.removeTask(id)) {
      console.log(`Task with ID '${id}' removed successfully.`);
    } else {
      console.error(`Task with ID '${id}' not found.`);
    } 
  });

program
  .command('list')
  .description('List all temporal tasks with their current status.')
  .action(() => {
    const tasks = taskManager.listTasks();
    if (tasks.length === 0) {
      console.log('No temporal tasks defined. Add one with `add` command!');
      return;
    }
    console.log('--- Temporal Tasks ---');
    tasks.forEach((task: TaskWithStatus) => {
      console.log(`ID: ${task.id}`);
      console.log(`  Name: ${task.name}`);
      console.log(`  Due: ${task.dueDate}`);
      if (task.description) {
        console.log(`  Description: ${task.description}`);
      }
      console.log(`  Status: ${task.status}`);
      console.log('----------------------');
    });
  });

program
  .command('status <id>')
  .description('Get the status of a specific task by its ID.')
  .action((id: string) => {
    const task = taskManager.getTaskById(id);
    if (task) {
      console.log(`Task '${task.name}' (ID: ${task.id}) status: ${task.status}`);
    } else {
      console.error(`Task with ID '${id}' not found.`);
    }
  });

program.parse(process.argv);
