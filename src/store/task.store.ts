import { Task } from '../models/task.model';

export class TaskStore {
    private tasks: Task[] = [];

    getAll(): Task[] {
        return this.tasks;
    }

    add(task: Task): void {
        this.tasks.push(task);
    }

    clear(): void {
        this.tasks = [];
    }
}
