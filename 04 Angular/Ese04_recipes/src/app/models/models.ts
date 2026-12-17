export interface RecipeModel{
    _id?: string; 
    name: string;
    description: string; 
    imagePath: string; 
    ingredients: IngredientModel[]
}
export interface IngredientModel{
    _id?: string; 
    name: string; 
    amount: number;
}