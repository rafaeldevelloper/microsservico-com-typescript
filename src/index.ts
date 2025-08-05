import express from 'express';
import userRoutes from './routes/userRoutes';

const app = express();
const port = 3000;

app.use(express.json());
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Microsserviço de usuários está rodando!');
});

app.listen(port, () => {
  console.log(`Microsserviço rodando em http://localhost:${port}`);
});