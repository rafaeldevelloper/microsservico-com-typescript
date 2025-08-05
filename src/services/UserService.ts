import { User } from '../models/User';

export class UserService {
  private users: User[] = [];

  getAllUsers(): User[] {
    return this.users;
  }

  getUserById(id: string): User | undefined {
    return this.users.find(user => user.id === id);
  }

  createUser(name: string, email: string): User {
    const newUser = new User(name, email);
    this.users.push(newUser);
    return newUser;
  }
}

export default new UserService();