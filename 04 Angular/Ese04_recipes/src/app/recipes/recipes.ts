import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RecipeDetail } from './recipe-detail/recipe-detail';
import { RecipeList } from './recipe-list/recipe-list';

@Component({
  selector: 'app-recipes',
  imports: [RecipeDetail, RecipeList],
  templateUrl: './recipes.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './recipes.css',
})
export class Recipes {}
