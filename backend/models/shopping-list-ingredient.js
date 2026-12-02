import { Model, DataTypes } from "sequelize";
import connection from "./db.js";

// Table de relation ShoppingList <-> Ingredient
class ShoppingListIngredient extends Model { };

ShoppingListIngredient.init({
    shoppingListId: {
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

export default ShoppingListIngredient;
