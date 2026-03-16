import { MOCK_DATA } from './data';
import type { FetchParams, FetchResult } from '../types';

/**
 * Simula una llamada a API con filtrado y paginación en el lado del servidor.
 * Incluye un delay de 600ms y un 10% de probabilidad de error.
 */
export const fetchTransactions = ({
  page,
  pageSize,
  filters,
}: FetchParams): Promise<FetchResult> => {
  return new Promise((resolve, reject) => {
    // 1. Simular Latencia de red (600ms)
    setTimeout(() => {
      
      // 2. Simular Error Aleatorio (10% de probabilidad)
      const shouldFail = Math.random() < 0.1;
      if (shouldFail) {
        return reject(new Error('Error de conexión: No se pudo obtener el historial de transacciones.'));
      }

      // 3. Clonar datos para no mutar el array original
      let filteredData = [...MOCK_DATA];

      // --- Lógica de Filtrado ---

      // Filtro por descripción (Buscador)
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = filteredData.filter((t) =>
          t.description.toLowerCase().includes(searchLower)
        );
      }

      // Filtro por tipo (Credit / Debit)
      if (filters.type && filters.type !== 'all') {
        filteredData = filteredData.filter((t) => t.type === filters.type);
      }

      // Filtro por estado
      if (filters.status && filters.status !== 'all') {
        filteredData = filteredData.filter((t) => t.status === filters.status);
      }

      // Filtro por moneda
      if (filters.currency && filters.currency !== 'all') {
        filteredData = filteredData.filter((t) => t.currency === filters.currency);
      }

      // Filtro por montos (Min / Max)
      if (filters.amountMin !== undefined && filters.amountMin !== null) {
        filteredData = filteredData.filter((t) => t.amount >= Number(filters.amountMin));
      }

      if (filters.amountMax !== undefined && filters.amountMax !== null) {
        filteredData = filteredData.filter((t) => t.amount <= Number(filters.amountMax));
      }

      // Filtro por fechas (ISO strings)
      if (filters.dateFrom) {
        filteredData = filteredData.filter((t) => t.date >= filters.dateFrom!);
      }

      if (filters.dateTo) {
        filteredData = filteredData.filter((t) => t.date <= filters.dateTo!);
      }

      // --- Lógica de Paginación ---
      const total = filteredData.length;
      const totalPages = Math.ceil(total / pageSize);
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const paginatedData = filteredData.slice(start, end);

      // 4. Devolver resultado exitoso
      resolve({
        data: paginatedData,
        total,
        page,
        pageSize,
        totalPages,
      });
    }, 600);
  });
};