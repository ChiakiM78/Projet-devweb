import { Model, DataTypes } from "sequelize";
import connection from "./db.js";

class ShoppingList extends Model { };

ShoppingList.init({
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    isPublic: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    sequelize: connection,
});

export default ShoppingList;
