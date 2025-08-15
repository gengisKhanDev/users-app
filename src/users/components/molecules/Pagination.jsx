import { memo } from "react";

function PaginationBase({ page, totalPages, onPage }) {
	if (totalPages <= 1) return null;

	const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

	return (
		<nav
			className="pagination"
			aria-label="Paginación"
			data-cy="pagination"
		>
			<button
				className="button"
				onClick={() => onPage(page - 1)}
				disabled={page === 1}
				aria-label="Anterior"
			>
				«
			</button>
			{pages.map((p) => (
				<button
					key={p}
					className={`button ${p === page ? "active" : ""}`}
					onClick={() => onPage(p)}
					aria-current={p === page ? "page" : undefined}
				>
					{p}
				</button>
			))}
			<button
				className="button"
				onClick={() => onPage(page + 1)}
				disabled={page === totalPages}
				aria-label="Siguiente"
			>
				»
			</button>
		</nav>
	);
}

const Pagination = memo(PaginationBase);
export default Pagination;
