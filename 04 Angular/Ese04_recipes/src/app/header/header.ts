import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.css',
})
export class Header {
  collapsed = signal(true);

  onBurgerClick() {
    this.collapsed.update((value) => !value);
  }
  onResize() {
    this.collapsed.set(true);
  }
}
