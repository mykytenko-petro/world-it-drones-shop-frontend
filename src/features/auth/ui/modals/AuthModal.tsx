import { useState } from "react";
import CloseIcon from "../../../../assets/icons/auth/close.svg?react";
import { Button } from "../../../../shared/components/ui/Button";
import Modal from "../../../../shared/components/ui/Modal";
import AuthorizationForm from "../forms/AuthorizationForm";
import styles from "./AuthModal.module.css";

interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

type Status = "Authorization" | "Registration" | "Success";

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
	const [status, setStatus] = useState<Status>("Authorization");

	const FORM_ID = "auth-modal-form";

	const renderHeaderText = () => {
		if (status === "Success") {
			return "Реєстрація";
		}

		return (
			<>
				<Button
					onClick={() => setStatus("Authorization")}
					className={
						status === "Registration" ? styles.disabled : undefined
					}
				>
					Авторизація
				</Button>
				{" / "}
				<Button
					onClick={() => setStatus("Registration")}
					className={
						status === "Authorization" ? styles.disabled : undefined
					}
				>
					Реєстрація
				</Button>
			</>
		);
	};

	const renderContent = () => {
		switch (status) {
			case "Authorization":
				return <AuthorizationForm />;
			case "Registration":
			case "Success":
		}
	};

	const renderButtons = () => {
		switch (status) {
			case "Authorization":
			case "Registration":
				return (
					<>
						<Button
							className={styles.footerButton}
							onClick={onClose}
						>
							СКАСУВАТИ
						</Button>
						<Button
							type="submit"
							form={FORM_ID}
							className={`${styles.footerButton} ${styles.submit}`}
						>
							{status === "Authorization"
								? "УВІЙТИ"
								: "ЗАРЕЄСТРУВАТИСЯ"}
						</Button>
					</>
				);
			case "Success":
				return (
					<Button className={styles.cancel} onClick={onClose}>
						ПЕРЕЙТИ НА САЙТ
					</Button>
				);
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className={styles.header}>
				<p className={styles.headerText}>{renderHeaderText()}</p>

				<Button onClick={onClose} className={styles.close}>
					<CloseIcon />
				</Button>
			</div>

			<div className={styles.content}>
				{renderContent()}

				<div className={styles.footer}>
					<div className={styles.buttons}>{renderButtons()}</div>

					{status === "Registration" ? (
						<p className={styles.info}>
							При вході або реєстрації, я підтверджую згоду<br/>
							з умовами <span>публічного договору</span>
						</p>
					) : undefined}
				</div>
			</div>
		</Modal>
	);
}
