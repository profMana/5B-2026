import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  collapsed = signal(true);

  onBurgerClick()
  {
    this.collapsed.update(value => !value);
  }
  onResize()
  {
    this.collapsed.set(true);
  }
}
