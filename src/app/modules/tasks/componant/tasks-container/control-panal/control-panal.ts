import { Component, effect, input, output, signal } from '@angular/core';
@Component({
  selector: 'app-control-panal',
  standalone: false,
  templateUrl: './control-panal.html',
  styleUrl: './control-panal.scss',
})
export class ControlPanal {
  addClicked = output<void>();
  searchChanged = output<string>();
  filterChanged = output<'all' | 'pending' | 'done'>();
  searchInput = signal('');
  clearTrigger = input(false);
  constructor() {
    effect(() => {
      if (this.clearTrigger()) {
        this.searchInput.set('');
      }
    });
  }

  onInput(event: Event) {
    this.searchInput.set((event.target as HTMLInputElement).value);
  }
  search(){
    this.searchChanged.emit(this.searchInput());
    
  }

  onFilter(event: Event) {
    const value = (event.target as HTMLSelectElement).value as
      'all' | 'pending' | 'done';

    this.filterChanged.emit(value);
  }

}
