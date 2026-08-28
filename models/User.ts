import mongoose, {
  Document,
  Model,
  Schema,
} from "mongoose";

export interface IUser
  extends Document {
  fullName: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: "beneficiary" | "admin";
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema =
  new Schema<IUser>(
    {
      fullName: {
        type: String,
        required: true,
        trim: true,
      },

      email: {
        type: String,
        required: true,
        unique: true,
        index: true,
        lowercase: true,
        trim: true,
      },

      phone: {
        type: String,
        required: true,
        trim: true,
        index: true,
      },

      passwordHash: {
        type: String,
        required: true,
      },

      role: {
        type: String,
        enum: [
          "beneficiary",
          "admin",
        ],
        default: "beneficiary",
        index: true,
      },

      active: {
        type: Boolean,
        default: true,
        index: true,
      },
    },
    {
      timestamps: true,
      versionKey: false,
      collection: "users",
    }
  );

const User: Model<IUser> =
  mongoose.models.User ||
  mongoose.model<IUser>(
    "User",
    UserSchema
  );

export default User;