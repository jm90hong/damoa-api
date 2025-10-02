import express, { Request, Response } from 'express';
import AdminRoute from './routes/AdminRoute';
import cors from 'cors';

const app = express();
const port = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());


app.get('/', (req: Request, res: Response) => {
  res.send({
    status: 'running',
    message: 'API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});


app.use('/api/admin', AdminRoute);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});