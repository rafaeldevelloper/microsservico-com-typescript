import { Request, Response } from 'express';
import userService from '../services/UserService';

export class UserController {
  getAll(req: Request, res: Response) {
    const users = userService.getAllUsers();
    res.json(users);
  }

  getById(req: Request, res: Response) {
    const user = userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado' });
    }
    res.json(user);
  }

  create(req: Request, res: Response) {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Nome e email são obrigatórios' });
    }

    const newUser = userService.createUser(name, email);
    res.status(201).json(newUser);
  }
}

export default new UserController();