import { TaskStore } from '../src/store/task.store';
import { TaskService } from '../src/services/task.service';

describe('TaskService', () => {
    let store: TaskStore;
    let service: TaskService;

    beforeEach(() => {
        store = new TaskStore();
        service = new TaskService(store);
    });

    describe('createTask', () => {
        it('should create a task with valid input', () => {
            const result = service.createTask({ title: 'Test task' });

            expect(result.errors).toBeUndefined();
            expect(result.task).toBeDefined();
            expect(result.task!.title).toBe('Test task');
            expect(result.task!.completed).toBe(false);
            expect(result.task!.id).toBeDefined();
            expect(result.task!.createdAt).toBeInstanceOf(Date);
        });

        it('should create a task with completed flag', () => {
            const result = service.createTask({ title: 'Done task', completed: true });

            expect(result.task!.completed).toBe(true);
        });

        it('should trim whitespace from title', () => {
            const result = service.createTask({ title: '  spaced title  ' });

            expect(result.task!.title).toBe('spaced title');
        });

        it('should return errors when title is missing', () => {
            const result = service.createTask({});

            expect(result.errors).toBeDefined();
            expect(result.errors!.length).toBeGreaterThan(0);
            expect(result.task).toBeUndefined();
        });

        it('should return errors when title is empty string', () => {
            const result = service.createTask({ title: '   ' });

            expect(result.errors).toBeDefined();
            expect(result.errors).toContain('title cannot be empty');
        });

        it('should return errors when title is not a string', () => {
            const result = service.createTask({ title: 123 });

            expect(result.errors).toBeDefined();
        });

        it('should return errors when completed is not boolean', () => {
            const result = service.createTask({ title: 'Test', completed: 'yes' });

            expect(result.errors).toBeDefined();
            expect(result.errors).toContain('completed must be a boolean');
        });

        it('should return errors when body is null', () => {
            const result = service.createTask(null);

            expect(result.errors).toBeDefined();
        });
    });

    describe('getAllTasks', () => {
        it('should return empty array initially', () => {
            const tasks = service.getAllTasks();

            expect(tasks).toEqual([]);
        });

        it('should return created tasks', () => {
            service.createTask({ title: 'First' });
            service.createTask({ title: 'Second' });

            const tasks = service.getAllTasks();

            expect(tasks.length).toBe(2);
            expect(tasks[0].title).toBe('First');
            expect(tasks[1].title).toBe('Second');
        });
    });
});
