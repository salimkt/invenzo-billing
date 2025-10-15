import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/authRoutes';
import invoiceRoutes from './routes/invoiceRoutes';
import { setupSwagger } from './swagger';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

setupSwagger(app);

app.use('/auth', authRoutes);
app.use('/invoices', invoiceRoutes);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
