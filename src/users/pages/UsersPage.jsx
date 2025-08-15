import { mockUsers } from "../data/mockUsers.js";
import UserList from "../components/organisms/UserList.jsx";

export default function UsersPage() {
	return (
		<div className="container">
			<h1 style={{ marginTop: 0 }}>Usuarios</h1>
			<UserList users={mockUsers} />
		</div>
	);
}
