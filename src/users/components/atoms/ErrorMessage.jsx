export default function ErrorMessage({ message }) {
	return (
		<div className="empty" role="alert">
			{message}
		</div>
	);
}
