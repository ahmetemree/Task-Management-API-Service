import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';

export class TaskController {
    constructor(private service: TaskService) { }

    list = (_req: Request, res: Response): void => {
        const tasks = this.service.getAllTasks();
        res.json(tasks);
    };

    create = (req: Request, res: Response): void => {
        const result = this.service.createTask(req.body);

        if (result.errors) {
            res.status(400).json({ errors: result.errors });
            return;
        }

        res.status(201).json(result.task);
    };
}
