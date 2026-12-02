import { Model, DataTypes } from "sequelize";
import connection from "./db.js";

// Table de relation Recipe <-> Ingredient
class RecipeIngredient extends Model { };

RecipeIngredient.init({
    recipeId: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    ingredientId: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    quantity: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    }
}, {
    sequelize: connection,
});

export default RecipeIngredient;
