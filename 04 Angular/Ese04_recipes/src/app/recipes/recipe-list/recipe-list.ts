import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RecipeItem } from '../recipe-item/recipe-item';

@Component({
  selector: 'app-recipe-list',
  imports: [RecipeItem],
  templateUrl: './recipe-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './recipe-list.css',
})
export class RecipeList {}
