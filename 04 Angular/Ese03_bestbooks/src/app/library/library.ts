import { Component } from '@angular/core';
import jsonBook from "./books.json";
import { bookModel, Book } from '../book/book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-library',
  imports: [Book, CommonModule, FormsModule],
  templateUrl: './library.html',
  styleUrl: './library.css',
})
export class Library {
  bookList: bookModel[] = jsonBook;
  showPages: boolean = false;

  selectedCountry: string = "";
  private countrySet: Set<string> = new Set(this.bookList.map(function(book)
  {
    return book.country;
  }));
  countryList: string[] = Array.from(this.countrySet);

  onRemoveBook(title: string)
  {
    this.bookList = this.bookList.filter(function(book)
    {
      return book.title != title;
    })
  }
}
