import type { Transaction, SortField, TransactionFilters } from '../../types';
import { formatCurrency } from '../../utils/formatters';

interface Props {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  pageSize: number;
  filters: TransactionFilters;
  onUpdateFilters: (newFilters: Partial<TransactionFilters>) => void;
}

export const TransactionTable = ({ 
  transactions, 
  isLoading, 
  error, 
  onRetry, 
  pageSize, 
  filters, 
  onUpdateFilters 
}: Props) => {

  // Manejo de ordenamiento
  const handleSort = (field: SortField) => {
    const isAsc = filters.sortBy === field && filters.sortOrder === 'asc';
    onUpdateFilters({
      sortBy: field,
      sortOrder: isAsc ? 'desc' : 'asc'
    });
  };

  const renderSortIcon = (field: SortField) => {
    if (filters.sortBy !== field) return <i className="bi bi-arrow-down-up ms-1 text-muted small"></i>;
    return filters.sortOrder === 'asc' 
      ? <i className="bi bi-sort-up ms-1 text-primary"></i> 
      : <i className="bi bi-sort-down ms-1 text-primary"></i>;
  };

  if (error) {
    return (
      <div className="alert alert-danger d-flex justify-content-between align-items-center my-4 shadow-sm" role="alert">
        <div><strong> Error:</strong> {error}</div>
        <button className="btn btn-danger btn-sm px-4" onClick={onRetry}>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="table-responsive card shadow-sm border-0 mt-3">
      <table className="table table-hover align-middle mb-0">
        <thead className="table-light">
          <tr>
            <th 
              className="py-3 ps-4 cursor-pointer" 
              onClick={() => handleSort('date')}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              Fecha {renderSortIcon('date')}
            </th>
            <th className="py-3">Descripción</th>
            <th className="py-3">Tipo</th>
            <th className="py-3">Estado</th>
            <th 
              className="py-3 text-end cursor-pointer" 
              onClick={() => handleSort('amount')}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              Monto {renderSortIcon('amount')}
            </th>
            <th className="py-3 pe-4">Cuenta Origen</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: pageSize }).map((_, i) => (
              <tr key={`skeleton-${i}`} className="placeholder-glow">
                <td className="ps-4"><span className="placeholder col-8 py-2"></span></td>
                <td><span className="placeholder col-10 py-2"></span></td>
                <td><span className="placeholder col-6 py-2"></span></td>
                <td><span className="placeholder col-7 py-2"></span></td>
                <td className="text-end"><span className="placeholder col-8 py-2"></span></td>
                <td className="pe-4"><span className="placeholder col-9 py-2"></span></td>
              </tr>
            ))
          ) : transactions.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center py-5 text-muted">No se encontraron movimientos.</td>
            </tr>
          ) : (
            transactions.map((t) => (
              <tr 
                key={t.id} 
                className={t.status === 'failed' ? 'table-danger-custom' : ''}
                style={t.status === 'failed' ? { backgroundColor: '#fff5f5' } : {}}
              >
                <td className="ps-4 text-secondary small">
                  {new Date(t.date).toLocaleDateString()}
                </td>
                <td className="fw-medium text-dark">{t.description}</td>
                <td>
                  <span className={`badge rounded-pill ${
                    t.type === 'credit' ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'
                  }`}>
                    {t.type === 'credit' ? 'Crédito' : 'Débito'}
                  </span>
                </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <span className={`dot ${t.status}`}></span>
                    <span className="text-capitalize small">{t.status}</span>
                  </div>
                </td>
                <td className={`text-end fw-bold ${t.type === 'debit' ? 'text-danger' : 'text-success'}`}>
                  {t.type === 'debit' ? '-' : '+'} {formatCurrency(t.amount, t.currency)}
                </td>
                <td className="pe-4">
                  <span 
                    className="text-muted font-monospace small" 
                    title={`Cuenta Destino: ${t.accountDestination}`}
                    style={{ borderBottom: '1px dotted #ccc', cursor: 'help' }}
                  >
                    {t.accountOrigin}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};