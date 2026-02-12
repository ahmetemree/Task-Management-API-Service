import { v4 as uuidv4 } from 'uuid';
import { Task } from '../models/task.model';
import { TaskStore } from '../store/task.store';
import { CreateTaskDto, validateCreateTask } from '../dtos/create-task.dto';

export class TaskService {
    constructor(private store: TaskStore) { }

    getAllTasks(): Task[] {
        return this.store.getAll();
    }

    createTask(body: unknown): { task?: Task; errors?: string[] } {
        const errors = validateCreateTask(body);

        if (errors.length > 0) {
            return { errors };
        }

        const dto = body as CreateTaskDto;

        const task: Task = {
            id: uuidv4(),
            title: dto.title.trim(),
            completed: dto.completed ?? false,
            createdAt: new Date(),
        };

        this.store.add(task);
        return { task };
    }
}
