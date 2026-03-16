import type { Transaction } from '../types';

const DESCRIPTIONS = [
  'Pago de Nómina', 'Transferencia Recibida', 'Compra Amazon', 
  'Suscripción Netflix', 'Pago Electricidad', 'Retiro Cajero', 
  'Depósito Cheque', 'Compra Supermercado', 'Inversión BTC',
  'Pago de Arriendo', 'Restaurante Local', 'Carga de Combustible',
  'Pago Internet', 'Transferencia entre cuentas', 'Compra de Farmacia'
];

/**
 * Genera un conjunto de 200 transacciones aleatorias para simular una base de datos.
 * Se exporta como MOCK_DATA para ser consumido por el cliente de API.
 */
export const MOCK_DATA: Transaction[] = Array.from({ length: 200 }).map((_, i) => {
  const currency = ['USD', 'CLP', 'EUR', 'BTC'][Math.floor(Math.random() * 4)] as any;
  const type = Math.random() > 0.4 ? 'debit' : 'credit';
  
  // Generar montos realistas basados en la moneda
  let amount = Math.random() * 1000;
  if (currency === 'CLP') amount = Math.floor(Math.random() * 850000) + 1000;
  if (currency === 'BTC') amount = Number((Math.random() * 0.02).toFixed(6));

  // Generar fechas aleatorias en los últimos 6 meses
  const sixMonthsAgo = 180 * 24 * 60 * 60 * 1000;
  const randomTime = Math.floor(Math.random() * sixMonthsAgo);
  const date = new Date(Date.now() - randomTime).toISOString();

  return {
    id: crypto.randomUUID(),
    date,
    description: `${DESCRIPTIONS[Math.floor(Math.random() * DESCRIPTIONS.length)]} #${i + 1}`,
    type,
    status: ['completed', 'pending', 'failed'][Math.floor(Math.random() * 3)] as any,
    amount,
    currency,
    accountOrigin: `CL-${Math.floor(100000 + Math.random() * 900000)}`,
    accountDestination: `CL-${Math.floor(100000 + Math.random() * 900000)}`,
  };
});