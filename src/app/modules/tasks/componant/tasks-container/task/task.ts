import { Component, input , output } from '@angular/core';
import { ITask } from '../../../../../core/interfaces/tasks';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task {
  task = input.required<ITask>();
  edit = output<ITask>();
  deleteTaskCompo = output<ITask>();
  toggleCompleted = output<ITask>();
  onToggleCompleted() {
    this.toggleCompleted.emit({
      ...this.task(),
      completed: !this.task().completed,
    });
  }       
    
  onEdit(): void {
  this.edit.emit(this.task());
}
  onDelete(): void {
    this.deleteTaskCompo.emit(this.task());
  }
  
}
