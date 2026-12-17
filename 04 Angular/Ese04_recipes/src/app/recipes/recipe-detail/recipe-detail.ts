import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: './recipe-detail.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail {
  onToggleDropdown() {}
  dropdownOpen() {}
  onAddToShoppingList() {}
  onEditRecipe() {}
  onDeleteRecipe() {}
}
