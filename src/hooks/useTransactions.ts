import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchTransactions } from '../api/client';
import type { Transaction, TransactionFilters, TransactionStatus, TransactionType, Currency, SortField, SortOrder } from '../types';

export const useTransactions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Estados locales
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // 1. Persistencia de pageSize en localStorage
  const getInitialPageSize = () => {
    const saved = localStorage.getItem('pageSize');
    return saved ? parseInt(saved, 10) : 10;
  };

  // 2. Leer filtros desde la URL
  const filters: TransactionFilters = {
    page: parseInt(searchParams.get('page') || '1', 10),
    pageSize: parseInt(searchParams.get('pageSize') || getInitialPageSize().toString(), 10),
    search: searchParams.get('search') || '',
    type: (searchParams.get('type') as TransactionType) || 'all',
    status: (searchParams.get('status') as TransactionStatus) || 'all',
    currency: (searchParams.get('currency') as Currency) || 'all',
    sortBy: (searchParams.get('sortBy') as SortField) || 'date',
    sortOrder: (searchParams.get('sortOrder') as SortOrder) || 'desc',
    dateFrom: searchParams.get('dateFrom') || '',
    dateTo: searchParams.get('dateTo') || '',
  };

  // 3. Función para actualizar filtros en la URL
  const updateFilters = useCallback((newFilters: Partial<TransactionFilters>) => {
    const updatedParams = new URLSearchParams(searchParams);
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === undefined || value === '' || value === 'all') {
        updatedParams.delete(key);
      } else {
        updatedParams.set(key, value.toString());
      }
    });

    // Si cambiamos cualquier filtro que no sea la página, volvemos a la página 1
    if (!newFilters.hasOwnProperty('page')) {
      updatedParams.set('page', '1');
    }

    // Persistir pageSize si cambió
    if (newFilters.pageSize) {
      localStorage.setItem('pageSize', newFilters.pageSize.toString());
    }

    setSearchParams(updatedParams);
  }, [searchParams, setSearchParams]);

  // 4. Carga de datos
  const loadTransactions = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchTransactions({
        page: filters.page || 1,
        pageSize: filters.pageSize || 10,
        filters
      });
      setTransactions(result.data);
      setTotal(result.total);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  }, [JSON.stringify(filters)]); // Serializamos para comparar cambios reales

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  return {
    transactions,
    isLoading,
    error,
    total,
    totalPages,
    filters,
    updateFilters,
    onRetry: loadTransactions
  };
};