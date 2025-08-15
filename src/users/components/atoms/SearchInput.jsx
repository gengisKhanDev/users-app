import { memo, useId } from "react";

function SearchInputBase({
	value,
	onChange,
	placeholder = "Buscar por nombre o email",
}) {
	const id = useId();
	return (
		<div className="header">
			<label htmlFor={id} style={{ fontWeight: 600, minWidth: 70 }}>
				Buscar
			</label>
			<input
				id={id}
				data-cy="search-input"
				className="input"
				type="text"
				value={value}
				placeholder={placeholder}
				onChange={(e) => onChange(e.target.value)}
				aria-label="Buscar usuarios"
			/>
		</div>
	);
}

const SearchInput = memo(SearchInputBase);
export default SearchInput;
