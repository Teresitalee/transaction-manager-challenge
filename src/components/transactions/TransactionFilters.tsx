import type { TransactionFilters as FilterType } from '../../types';
import { useEffect, useState } from 'react';

interface Props {
  filters: FilterType;
  onUpdate: (filters: Partial<FilterType>) => void;
  onClear: () => void;
}

export const TransactionFilters = ({ filters, onUpdate, onClear }: Props) => {
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  useEffect(() => {
    const delay = setTimeout(() => {
      onUpdate({ search: searchTerm });
    }, 300);
    return () => clearTimeout(delay);
  }, [searchTerm]);

  return (
    <div className="card shadow-sm mb-4 border-0">
      <div className="card-body bg-white rounded">
        <div className="row g-3">
          {/* Fila 1: Búsqueda y Selectores básicos */}
          <div className="col-md-4">
            <label className="form-label small fw-bold text-secondary">Descripción</label>
            <input 
              type="text" 
              className="form-control form-control-sm" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar transacción..."
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-bold text-secondary">Tipo</label>
            <select className="form-select form-select-sm" value={filters.type} onChange={(e) => onUpdate({ type: e.target.value as any })}>
              <option value="all">Todos</option>
              <option value="credit">Crédito</option>
              <option value="debit">Débito</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-bold text-secondary">Estado</label>
            <select className="form-select form-select-sm" value={filters.status} onChange={(e) => onUpdate({ status: e.target.value as any })}>
              <option value="all">Todos</option>
              <option value="completed">Completado</option>
              <option value="pending">Pendiente</option>
              <option value="failed">Fallido</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-bold text-secondary">Moneda</label>
            <select className="form-select form-select-sm" value={filters.currency} onChange={(e) => onUpdate({ currency: e.target.value as any })}>
              <option value="all">Todas</option>
              <option value="USD">USD</option>
              <option value="CLP">CLP</option>
              <option value="BTC">BTC</option>
            </select>
          </div>
          <div className="col-md-2 d-flex align-items-end">
            <button className="btn btn-outline-danger btn-sm w-100" onClick={() => { setSearchTerm(''); onClear(); }}>
              Limpiar
            </button>
          </div>

          {/* Fila 2: Fechas y Montos */}
          <div className="col-md-3">
            <label className="form-label small fw-bold text-secondary">Desde</label>
            <input type="date" className="form-control form-control-sm" value={filters.dateFrom || ''} onChange={(e) => onUpdate({ dateFrom: e.target.value })} />
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-bold text-secondary">Hasta</label>
            <input type="date" className="form-control form-control-sm" value={filters.dateTo || ''} onChange={(e) => onUpdate({ dateTo: e.target.value })} />
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-bold text-secondary">Monto Mín</label>
            <input type="number" className="form-control form-control-sm" placeholder="0" value={filters.amountMin || ''} onChange={(e) => onUpdate({ amountMin: e.target.value ? Number(e.target.value) : undefined })} />
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-bold text-secondary">Monto Máx</label>
            <input type="number" className="form-control form-control-sm" placeholder="999999" value={filters.amountMax || ''} onChange={(e) => onUpdate({ amountMax: e.target.value ? Number(e.target.value) : undefined })} />
          </div>
        </div>
      </div>
    </div>
  );
};