import { useSearchParams } from "react-router";

export function VerifyEmailPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");

    if (!token) {
        return <p>Недійсне посилання</p>;
    }

    return (
        <h1>Підтвердження пошти</h1>
    );
}