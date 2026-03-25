import { Router, Response } from 'express';
import pool from '../db';
import { AuthRequest, authMiddleware } from '../middleware/auth';

export const tasksRouter = Router();

// All task routes require authentication
tasksRouter.use(authMiddleware);

interface ParsedRequest {
  id: string;
}

interface CreateTaskRequest {
  title: string;
  description?: string;
}

interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
}

// GET /tasks - Read all user's tasks
tasksRouter.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user?.userId]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Error fetching tasks' });
  }
});

// GET /tasks/:id - Read single task
tasksRouter.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
      [id, req.user?.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ message: 'Error fetching task' });
  }
});

// POST /tasks - Create task
tasksRouter.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const body = req.body as unknown;
    const { title, description } = body as CreateTaskRequest;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const result = await pool.query(
      'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
      [req.user?.userId, title, description || null]
    );

    res.status(201).json({ message: 'Task created', task: result.rows[0] });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: 'Error creating task' });
  }
});

// PUT /tasks/:id - Update task
tasksRouter.put('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;
    const { title, description, completed } = req.body as UpdateTaskRequest;

    // Check task exists and belongs to user
    const taskCheck = await pool.query(
      'SELECT id FROM tasks WHERE id = $1 AND user_id = $2',
      [id, req.user?.userId]
    );

    if (taskCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Build update query dynamically
    const updateFields: string[] = [];
    const updateValues: (string | boolean | undefined)[] = [];

    if (title !== undefined) {
      updateFields.push('title = $' + (updateValues.length + 3));
      updateValues.push(title);
    }
    if (description !== undefined) {
      updateFields.push('description = $' + (updateValues.length + 3));
      updateValues.push(description);
    }
    if (completed !== undefined) {
      updateFields.push('completed = $' + (updateValues.length + 3));
      updateValues.push(completed);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: 'No fields to update' });
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');

    const updateQuery = `UPDATE tasks SET ${updateFields.join(', ')} WHERE id = $1 AND user_id = $2 RETURNING *`;
    const updateResult = await pool.query(updateQuery, [id, req.user?.userId, ...updateValues]);

    res.json({ message: 'Task updated', task: updateResult.rows[0] });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ message: 'Error updating task' });
  }
});

// DELETE /tasks/:id - Delete task
tasksRouter.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const id = req.params.id;

    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING id',
      [id, req.user?.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: 'Error deleting task' });
  }
});
