export type Currency = 'USD' | 'EUR' | 'CLP' | 'BTC';
export type TransactionType = 'credit' | 'debit';
export type TransactionStatus = 'completed' | 'pending' | 'failed';
export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  currency: Currency;
  accountOrigin: string;
  accountDestination: string;
}

export interface TransactionFilters {
  page?: number;
  pageSize?: number;
  search?: string;
  type?: TransactionType | 'all';
  status?: TransactionStatus | 'all';
  currency?: Currency | 'all';
  sortBy?: SortField;
  sortOrder?: SortOrder;
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
}

export interface FetchParams {
  page: number;
  pageSize: number;
  filters: TransactionFilters;
}

export interface FetchResult {
  data: Transaction[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}