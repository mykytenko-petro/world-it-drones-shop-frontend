import { useState } from "react";
import CloseIcon from "../../../../assets/icons/auth/close.svg?react";
import eyeImg from "../../../../assets/images/auth/eye.png";
import Modal from "../../../../shared/components/ui/Modal";
import styles from "./AuthModal.module.css";
import { Button } from "../../../../shared/components/ui/Button";


interface AuthModalProps {
	isOpen: boolean;
	onClose: () => void;
}

type Status = "Authorization" | "Registration" | "Success";

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
	const [status, setStatus] = useState<Status>("Authorization");

	const headers = {
		Authorization: <p>
			<Button onClick={() => setStatus("Authorization")}>Авторизація</Button> 
			/
			 <Button onClick={() => setStatus("Registration")}>Реєстрація</Button></p>,
		Registration: <div></div>,
		Success: <div></div>,
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className={styles.header}>
				{headers[status]}

				<Button onClick={() => onClose()} className={styles.close}>
					<CloseIcon />
				</Button>
			</div>

			{/* <div className={styles.top}>
				<div className={styles.title}>
					<span className={styles.activeTab}>Авторизація</span>
					<span> / </span>
					<span className={styles.noactiveTab}>Реєстрація</span>
				</div>
				<button
					type="button"
					className={styles.close}
					onClick={onClose}
				>
					<img src={closeImg} alt="Close" />
				</button>
			</div>

			<form className={styles.middle} noValidate>
				<div className={styles.field}>
					<div className={styles.textauth}>Email</div>
					<input
						className={styles.input}
						id="email"
						type="email"
						placeholder="Введіть email"
					/>
				</div>

				<div className={styles.field}>
					<div className={styles.textauth}>Пароль</div>
					<div className={styles.passwordWrapper}>
						<input
							className={styles.input}
							id="password"
							type="password"
							placeholder="Введіть пароль"
						/>
						<button type="button" className={styles.eye}>
							<img src={eyeImg} alt="Toggle password" />
						</button>
					</div>
				</div>

				<p className={styles.forgotPass}>Забули пароль?</p>

				<div className={styles.errorsBlock} />

				<div className={styles.buttons}>
					<button
						type="button"
						className={styles.cancel}
						onClick={onClose}
					>
						СКАСУВАТИ
					</button>
					<button type="submit" className={styles.submit}>
						УВІЙТИ
					</button>
				</div>
			</form> */}
		</Modal>
	);
}
