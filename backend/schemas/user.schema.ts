import mongoose, { Model } from 'mongoose'
import bcrypt from 'bcrypt';

export interface IUser {
  email: string;
  password: string;
  username?: string;
  matchPassword(password: string): Promise<boolean>;
}

const UserSchema = new mongoose.Schema({
  username: {type: String, required: true},
  email: {type: String, required: true, unique: true},
  password: {type: String, required: true},
});

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

UserSchema.methods.matchPassword = async function (plain: string) {
  return bcrypt.compare(plain, this.password);
};

const User: Model<IUser> = mongoose.model<IUser>("User", UserSchema);
export default User