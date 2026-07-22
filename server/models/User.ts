import bcrypt from "bcryptjs";
import { DBStore } from "../utils/dbStore";

export interface IUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: "user" | "admin";
  createdAt?: string;
}

// Pre-seeded users with hashed passwords
const salt = bcrypt.genSaltSync(10);
const SEED_USERS: IUser[] = [
  {
    id: "user-1",
    name: "Admin User",
    email: "admin@codealpha.com",
    password: bcrypt.hashSync("AdminPassword123", salt),
    role: "admin",
  },
  {
    id: "user-2",
    name: "John Doe",
    email: "john@example.com",
    password: bcrypt.hashSync("UserPassword123", salt),
    role: "user",
  },
];

export const UserStore = new DBStore<IUser>("users", SEED_USERS);
