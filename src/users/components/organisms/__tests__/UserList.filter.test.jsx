import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import UserList from "../UserList.jsx";

const users = [
	{ id: 1, name: "Ana Gómez", email: "ana.gomez@example.com" },
	{ id: 2, name: "Bruno Díaz", email: "bruno.diaz@example.com" },
	{ id: 3, name: "Carla López", email: "carla.lopez@example.com" },
	{ id: 4, name: "Diego Pérez", email: "diego.perez@example.com" },
	{ id: 5, name: "Elena Vargas", email: "elena.vargas@example.com" },
];

describe("UserList (integración)", () => {
	test("filtra por nombre o email en tiempo real", async () => {
		render(<UserList users={users} />);
		const user = userEvent.setup();

		const input = screen.getByLabelText(/buscar usuarios/i);
		await user.type(input, "carla");

		expect(await screen.findByText("Carla López")).toBeInTheDocument();
		expect(screen.queryByText("Ana Gómez")).toBeNull();
	});
});
