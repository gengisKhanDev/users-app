import { useDeferredValue, useMemo, useState, useCallback } from "react";
import SearchInput from "../../components/atoms/SearchInput.jsx";
import ErrorMessage from "../../components/atoms/ErrorMessage.jsx";
import UserTable from "../../components/molecules/UserTable.jsx";
import Pagination from "../../components/molecules/Pagination.jsx";

const PAGE_SIZE = 5;

export default function UserList({ users }) {
	const [query, setQuery] = useState("");
	const [page, setPage] = useState(1);

	const deferredQuery = useDeferredValue(query);

	const filtered = useMemo(() => {
		const q = deferredQuery.trim().toLowerCase();
		if (!q) return users;
		return users.filter(
			(u) =>
				u.name.toLowerCase().includes(q) ||
				u.email.toLowerCase().includes(q)
		);
	}, [users, deferredQuery]);

	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

	const currentPageItems = useMemo(() => {
		const start = (page - 1) * PAGE_SIZE;
		return filtered.slice(start, start + PAGE_SIZE);
	}, [filtered, page]);

	const handleQuery = useCallback((q) => {
		setQuery(q);
		setPage(1);
	}, []);

	const handlePage = useCallback(
		(p) => {
			if (p < 1 || p > totalPages) return;
			setPage(p);
		},
		[totalPages]
	);

	if (!users || users.length === 0) {
		return <ErrorMessage message="La lista de usuarios está vacía." />;
	}

	return (
		<section>
			<SearchInput value={query} onChange={handleQuery} />
			<UserTable users={currentPageItems} />
			<Pagination
				page={page}
				totalPages={totalPages}
				onPage={handlePage}
			/>
		</section>
	);
}
