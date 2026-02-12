import express from 'express';
import { TaskStore } from './store/task.store';
import { TaskService } from './services/task.service';
import { TaskController } from './controllers/task.controller';
import { createTaskRouter } from './routes/task.routes';
import { errorHandler } from './middlewares/error-handler';

export function createApp(store?: TaskStore) {
    const app = express();

    app.use(express.json());

    const taskStore = store ?? new TaskStore();
    const taskService = new TaskService(taskStore);
    const taskController = new TaskController(taskService);

    app.use('/tasks', createTaskRouter(taskController));

    app.use(errorHandler);

    return app;
}
