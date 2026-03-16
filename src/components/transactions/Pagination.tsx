interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: Props) => {
  // Evitar renderizar si solo hay una página
  if (totalPages <= 1) return null;

  return (
    <nav>
      <ul className="pagination pagination-sm mb-0">
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>
            Anterior
          </button>
        </li>
        
        {/* Un indicador simple de página actual */}
        <li className="page-item disabled">
          <span className="page-link text-dark fw-bold">
            Página {currentPage} de {totalPages}
          </span>
        </li>

        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>
            Siguiente
          </button>
        </li>
      </ul>
    </nav>
  );
};