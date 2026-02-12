export interface CreateTaskDto {
    title: string;
    completed?: boolean;
}

export function validateCreateTask(body: unknown): string[] {
    const errors: string[] = [];

    if (!body || typeof body !== 'object') {
        errors.push('Request body must be a JSON object');
        return errors;
    }

    const data = body as Record<string, unknown>;

    if (!data.title || typeof data.title !== 'string') {
        errors.push('title is required and must be a string');
    } else if (data.title.trim().length === 0) {
        errors.push('title cannot be empty');
    }

    if (data.completed !== undefined && typeof data.completed !== 'boolean') {
        errors.push('completed must be a boolean');
    }

    return errors;
}
