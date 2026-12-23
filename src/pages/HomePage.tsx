import { useState } from "react";
import styles from "./HomePage.module.css";

interface HomePageProps {
email: string;
}

export default function HomePage({ email }: HomePageProps) {
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function resendVerification() {
        setIsLoading(true);
        setMessage("");

        try {
            const response = await fetch(
                "http://localhost:3000/auth/resend-verification",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify({ email }),
                },
            );

            if (!response.ok) {
                setMessage("Не вдалося надіслати листа. Спробуйте ще раз.");
                return;
            }

            setMessage("Лист успішно надіслано повторно.");
        } catch {
            setMessage("Не вдалося надіслати листа. Спробуйте ще раз.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={styles.overlay}>
            <main className={styles.container}>
                <button className={styles.close} type="button">
                    
                </button>

                <h1 className={styles.title}>Перевірте пошту</h1>

                <p>{email}</p>

                <p className={styles.text}>
                    Посилання дійсне протягом 30 хвилин.
                </p>

                <button
                    className={styles.button}
                    type="button"
                    onClick={resendVerification}
                    disabled={isLoading}
                >
                    {isLoading ? "Надсилання..." : "Надіслати ще раз"}
                </button>

                {message && (
                    <p className={styles.text}>{message}</p>
                )}
            </main>
        </div>
    );
}
