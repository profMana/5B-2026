import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-shopping-edit',
  imports: [FormsModule],
  templateUrl: './shopping-edit.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './shopping-edit.css',
})
export class ShoppingEdit {
  name = signal('');
  amount = signal<number | null>(null);

  onSubmit() {}
  onClear() {}
}
