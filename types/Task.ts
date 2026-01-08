/**
 * Priority levels for tasks
 */
export type Priority = 'low' | 'medium' | 'high';

/**
 * Task type definition
 * Represents a single task item in the task manager
 */
export interface Task {
  /** Unique identifier for the task */
  id: string;
  /** Task description/title */
  text: string;
  /** Whether the task has been completed */
  completed: boolean;
  /** Timestamp when the task was created */
  createdAt: Date;
  /** Priority level of the task */
  priority: Priority;
}
