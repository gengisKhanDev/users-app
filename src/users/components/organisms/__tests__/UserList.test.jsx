import { render, screen } from "@testing-library/react";
import UserList from "../UserList.jsx";

const users = Array.from({ length: 10 }, (_, i) => ({
	id: i + 1,
	name: `User ${i + 1}`,
	email: `user${i + 1}@mail.com`,
}));

describe("UserList (unit)", () => {
	test("renderiza búsqueda y 5 filas iniciales", () => {
		render(<UserList users={users} />);

		const input = screen.getByLabelText(/buscar usuarios/i);
		expect(input).toBeInTheDocument();

		const rows = screen.getAllByRole("row");

		const bodyCells = screen.getAllByRole("cell", { name: /user/i });
		expect(bodyCells.length).toBe(5);
	});
});
