import request from 'supertest';
import { createApp } from '../src/app';
import { TaskStore } from '../src/store/task.store';

describe('Task Routes', () => {
    let app: ReturnType<typeof createApp>;
    let store: TaskStore;

    beforeEach(() => {
        store = new TaskStore();
        app = createApp(store);
    });

    describe('GET /tasks', () => {
        it('should return empty array when no tasks exist', async () => {
            const res = await request(app).get('/tasks');

            expect(res.status).toBe(200);
            expect(res.body).toEqual([]);
        });

        it('should return all tasks', async () => {
            await request(app)
                .post('/tasks')
                .send({ title: 'Task 1' });

            await request(app)
                .post('/tasks')
                .send({ title: 'Task 2' });

            const res = await request(app).get('/tasks');

            expect(res.status).toBe(200);
            expect(res.body.length).toBe(2);
        });
    });

    describe('POST /tasks', () => {
        it('should create a task and return 201', async () => {
            const res = await request(app)
                .post('/tasks')
                .send({ title: 'New task' });

            expect(res.status).toBe(201);
            expect(res.body.title).toBe('New task');
            expect(res.body.completed).toBe(false);
            expect(res.body.id).toBeDefined();
            expect(res.body.createdAt).toBeDefined();
        });

        it('should create a task with completed true', async () => {
            const res = await request(app)
                .post('/tasks')
                .send({ title: 'Completed task', completed: true });

            expect(res.status).toBe(201);
            expect(res.body.completed).toBe(true);
        });

        it('should return 400 when title is missing', async () => {
            const res = await request(app)
                .post('/tasks')
                .send({});

            expect(res.status).toBe(400);
            expect(res.body.errors).toBeDefined();
        });

        it('should return 400 when title is empty', async () => {
            const res = await request(app)
                .post('/tasks')
                .send({ title: '' });

            expect(res.status).toBe(400);
        });

        it('should return 400 when body is not json', async () => {
            const res = await request(app)
                .post('/tasks')
                .send('not json')
                .set('Content-Type', 'text/plain');

            expect(res.status).toBe(400);
        });
    });
});
