import type { Transaction } from '../types';

export const exportToCSV = (transactions: Transaction[]) => {
  const headers = ['Fecha', 'Descripción', 'Tipo', 'Estado', 'Monto', 'Moneda', 'Cuenta Origen'];
  
  const rows = transactions.map(t => [
    new Date(t.date).toLocaleDateString(),
    t.description.replace(/,/g, ''), // Limpiamos comas para no romper las columnas
    t.type === 'credit' ? 'Crédito' : 'Débito',
    t.status,
    t.amount.toString(),
    t.currency,
    t.accountOrigin
  ]);

  // Unimos todo con saltos de línea y comas
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // Crear el link de descarga
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `reporte-transacciones-${new Date().getTime()}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};