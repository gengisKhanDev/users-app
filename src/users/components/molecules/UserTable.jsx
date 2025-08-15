import { memo } from "react";

function UserTableBase({ users }) {
	return (
		<div className="table-wrap">
			<table data-cy="users-table">
				<thead>
					<tr>
						<th style={{ width: 80 }}>ID</th>
						<th>Nombre</th>
						<th>Email</th>
					</tr>
				</thead>
				<tbody>
					{users.length === 0 ? (
						<tr>
							<td colSpan="3" className="empty">
								Sin resultados.
							</td>
						</tr>
					) : (
						users.map((u) => (
							<tr key={u.id}>
								<td>{u.id}</td>
								<td>{u.name}</td>
								<td>{u.email}</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
}

const UserTable = memo(UserTableBase);
export default UserTable;
