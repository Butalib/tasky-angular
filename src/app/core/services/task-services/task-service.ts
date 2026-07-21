import { Injectable } from '@angular/core';
import { ApiService } from '../apiService';
import { ITask } from '../../interfaces/tasks';
import { BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  constructor(
    private apiService: ApiService
  ) {}
  private tasksSubject = new BehaviorSubject<ITask[] | null>(null);
  tasks$ = this.tasksSubject.asObservable();
  // loadTasks() {
  //   this.apiService.get<ITask[]>('tasks').subscribe((tasks) => {
  //     this.tasksSubject.next(tasks);
  //   });
  // }
  loadTasks() {
  return this.apiService.get<ITask[]>('tasks').pipe(
    tap(tasks => {
      this.tasksSubject.next(tasks);
    })
  );
}
  getTasks() {
    return this.apiService.get<ITask[]>('tasks');
  }

  addTask(task: ITask) {
    return this.apiService.post('tasks', task).pipe(
      // Update the tasksSubject with the new task
      tap((newTask: ITask) => {
        const currentTasks = this.tasksSubject.getValue();
        this.tasksSubject.next([...currentTasks!, newTask]);
      })
    );
  }

  updateTask(task: ITask) {
    return this.apiService.put(`tasks/${task.id}`, task).pipe(
      // Update the tasksSubject with the updated task
      tap((updatedTask: ITask) => {
        const currentTasks = this.tasksSubject.getValue();
        const updatedTasks = currentTasks!.map((t) => (t.id === updatedTask.id ? updatedTask : t));
        this.tasksSubject.next(updatedTasks);
      })
    );
  }

  deleteTask(taskId: number) {
    return this.apiService.delete(`tasks/${taskId}`).pipe(
      // Update the tasksSubject by removing the deleted task
      tap(() => {
        const currentTasks = this.tasksSubject.getValue();
        this.tasksSubject.next(currentTasks!.filter((t) => t.id !== taskId));
      })
    );
  }
}
