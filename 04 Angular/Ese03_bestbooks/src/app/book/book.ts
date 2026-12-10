import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface bookModel
{
  author: string,
  country: string,
  pages: number,
  title: string,
  year: number
}

@Component({
  selector: '[app-book]',
  imports: [NgClass],
  templateUrl: './book.html',
  styleUrl: './book.css',
})

export class Book {
  @Input() book!: bookModel;
  @Input() showPages!: boolean

  @Output() deleteBookEvent = new EventEmitter<string>();

  onTitleClick()
  {
    this.deleteBookEvent.emit(this.book.title);
  }
}
