import { Component, input, output } from '@angular/core';
import { ITask } from '../../../../core/interfaces/tasks';
import { TaskService } from '../../../../core/services/task-services/task-service';

@Component({
  selector: 'app-delet-model',
  standalone: false,
  templateUrl: './delet-model.html',
  styleUrl: './delet-model.scss',
})
export class DeletModel {
  constructor(
    private taskService: TaskService
  ) {}
  isOpen = input.required<boolean>();
  selectedTask = input<ITask | null>(null);
  close = output<void>();
confirmDelete() {
  const task = this.selectedTask();
  if (!task) return;
  this.taskService.deleteTask(task.id!)
    .subscribe({
      next: () => {
        this.close.emit();
      },
      error: err => {
        console.error(err);
      }
    });
}
}
