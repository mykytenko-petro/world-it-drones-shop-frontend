import { useSearchParams } from "react-router";

export function VerifyEmailPage() {
	const [searchParams] = useSearchParams();
	const token = searchParams.get("token");

	return (
		<div style={{ paddingTop: "14vh" }}>
			{token ? <h1>Підтвердження пошти</h1> : <p>Недійсне посилання</p>}
		</div>
	);
}
