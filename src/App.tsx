import { useTransactions } from './hooks/useTransactions';
import { TransactionFilters } from './components/transactions/TransactionFilters';
import { TransactionTable } from './components/transactions/TransactionTable';
import { Pagination } from './components/transactions/Pagination';
import { exportToCSV } from './utils/csv';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const {
    transactions,
    isLoading,
    error,
    filters,
    updateFilters,
    total,
    totalPages,
    onRetry
  } = useTransactions();

  const handleExport = () => {
    if (transactions.length > 0) {
      exportToCSV(transactions);
    } else {
      alert("No hay datos para exportar con los filtros actuales.");
    }
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <h1 className="fw-bold text-dark mb-1">Historial de Transacciones</h1>
            <p className="text-muted">Gestiona y visualiza tus movimientos bancarios</p>
          </div>
          <button 
            className="btn btn-success shadow-sm px-4" 
            onClick={handleExport}
            disabled={isLoading || transactions.length === 0}
          >
            <i className="bi bi-download me-2"></i> Exportar CSV
          </button>
        </div>

        {/* Filtros */}
        <TransactionFilters 
          filters={filters}
          onUpdate={updateFilters} onClear={function (): void {
            throw new Error('Function not implemented.');
          } }        />

        {/* Tabla */}
        <TransactionTable 
          transactions={transactions}
          isLoading={isLoading}
          error={error}
          onRetry={onRetry}
          pageSize={filters.pageSize || 10}
          filters={filters}
          onUpdateFilters={updateFilters}
        />

        {/* Paginación */}
        {!error && !isLoading && transactions.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mt-4">
            <div className="text-muted small">
              Mostrando <strong>{transactions.length}</strong> de <strong>{total}</strong> resultados
            </div>
            <Pagination 
              currentPage={filters.page || 1}
              totalPages={totalPages}
              onPageChange={(page) => updateFilters({ page })}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;