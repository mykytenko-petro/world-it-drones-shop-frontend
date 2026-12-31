import { useState } from "react";
import Modal from "../../../../shared/components/ui/Modal";
import AuthorizationForm from "../forms/AuthorizationForm";
import { RegistrationForm } from "../forms/RegistrationForm";
import ModalCloseButton from "../../../../assets/images/auth/ModalCloseButton.png";
import styles from "../forms/Common.module.css";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

type Status = "Authorization" | "Registration" | "Success";

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
	const [status, setStatus] = useState<Status>("Authorization");

	const renderHeaderText = () => {
		if (status === "Success") {
			return "Реєстрація";
		}

		if (status === "Authorization") {
			return (
				<>
					Авторизація /{" "}
					<span onClick={() => setStatus("Registration")}>
						Реєстрація
					</span>
				</>
			);
		}

		return (
			<>
				<span onClick={() => setStatus("Authorization")}>
					Авторизація
				</span>{" "}
				/ Реєстрація
			</>
		);
	};

	const renderContent = () => {
		switch (status) {
			case "Authorization":
				return <AuthorizationForm onClose={onClose} />;
			case "Registration":
				return (
					<RegistrationForm
						onClose={onClose}
						onSuccess={() => setStatus("Success")}
						onSwitchToLogin={() => setStatus("Authorization")}
					/>
				);
			case "Success":
				return <p>Реєстрація успішна!</p>;
		}
	};


	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className={styles.modalOverlay}>
				<div className={styles.modalBox}>
					<div className={styles.modalTop}>
						<h2>{renderHeaderText()}</h2>
						<button type="button" onClick={onClose}>
							<img src={ModalCloseButton} alt="Закрити" />
						</button>
					</div>

					{renderContent()}
				</div>
			</div>
		</Modal>
	);
}
