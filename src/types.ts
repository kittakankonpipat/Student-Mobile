export type Recipe = {
    id: number;
    name: string;
    image: string;
    cuisine: string;
    difficulyt: string;
    rating: number;
    prepTimeMinutes: number;
    cookTimeMinutes: number;
    mealType: string[];
}