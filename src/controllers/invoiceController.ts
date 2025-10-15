import { Request, Response } from 'express';
import { pool } from '../config/database';

export const getInvoices = async (req: Request, res: Response) => {
  const { data, error } = await pool.query('SELECT * FROM invoices WHERE user_id = $1', [(req as any).user.id]);
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.json(data.rows);
};

export const createInvoice = async (req: Request, res: Response) => {
  const { customer_name, amount, due_date, status } = req.body;
  const { data, error } = await pool.query(
    'INSERT INTO invoices (user_id, customer_name, amount, due_date, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
    [(req as any).user.id, customer_name, amount, due_date, status]
  );
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  res.status(201).json(data.rows[0]);
};

export const updateInvoice = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { customer_name, amount, due_date, status } = req.body;
  const { data, error } = await pool.query(
    'UPDATE invoices SET customer_name = $1, amount = $2, due_date = $3, status = $4 WHERE id = $5 AND user_id = $6 RETURNING *',
    [customer_name, amount, due_date, status, id, (req as any).user.id]
  );
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  if (data.rowCount === 0) {
    return res.status(404).json({ error: 'Invoice not found' });
  }
  res.json(data.rows[0]);
};

export const deleteInvoice = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { data, error } = await pool.query('DELETE FROM invoices WHERE id = $1 AND user_id = $2 RETURNING *', [id, (req as any).user.id]);
  if (error) {
    return res.status(500).json({ error: error.message });
  }
  if (data.rowCount === 0) {
    return res.status(404).json({ error: 'Invoice not found' });
  }
  res.status(204).send();
};
