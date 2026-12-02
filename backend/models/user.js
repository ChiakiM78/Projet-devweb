import { Model, DataTypes } from "sequelize";
import connection from "./db.js";
import bcrypt from "bcryptjs";

class User extends Model {
    // Le mot de passe (hashé) ne sort jamais de l'API
    toJSON() {
        const values = { ...this.get() };
        delete values.password;
        return values;
    }
};

User.init({
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: "USER",
        validate: {
            isIn: [["USER", "ADMIN"]]
        }
    },
    lastname: DataTypes.STRING,
    firstname: DataTypes.STRING
}, {
    sequelize: connection,
});

async function hashPassword(user) {
    user.password = await bcrypt.hash(user.password, await bcrypt.genSalt());
}

User.addHook("beforeCreate", hashPassword)
User.addHook("beforeUpdate", (user, { fields }) => {
    if (fields.includes("password")) {
        return hashPassword(user);
    }
})

export default User;
