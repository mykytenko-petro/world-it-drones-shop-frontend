import { useState } from "react";
import styles from "./Common.module.css";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../api/authApi";
import eyeHideIcon from "../../../../assets/images/auth/eye-hide.png";
import ModalCloseButton from "../../../../assets/images/auth/ModalCloseButton.png";

interface AuthorizationFormValues {
	email: string;
	password: string;
}

export default function AuthorizationForm({ onClose }: { onClose?: () => void }) {
	const {
			register,
			formState: { errors },
		} = useForm<AuthorizationFormValues>({ mode: "onTouched" });
	
		const [{ isLoading }] = useLoginMutation();
		const [showPass, setShowPass] = useState(false);
	
	return (
		<div className={styles.modalOverlay}>
			<div className={styles.modalBox}>
				<div className={styles.modalTop}>
					<h2>
						<span>Авторизація / </span>Реєстрація
					</h2>
					<button
						type="button"
						onClick={onClose}
						disabled={isLoading}
					>
						<img src={ModalCloseButton}/>
					</button>
				</div>
				<form noValidate>
					<div className={styles.formA}>
						<div className={styles.field}>
							<label>Email</label>
							<input
								type="email"
								placeholder="Введіть email"
								disabled={isLoading}
								{...register("email", {
									required: "Введіть email",
									pattern: {
										value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
										message: "Некоректний email",
									},
								})}
							/>
							{errors.email && (
								<small>{errors.email.message}</small>
							)}
						</div>

						<div className={styles.field}>
							<label>Пароль</label>
							<div className={styles.passBox}>
								<input
									id="password"
									type={
										showPass ? "text" : "password"
									}
									placeholder="Введіть пароль"
									disabled={isLoading}
									{...register("password", {
										required: "Введіть пароль",
										minLength: {
											value: 6,
											message:
												"Мінімум 6 символів",
										},
									})}
								/>
								<button
									type="button"
									onClick={() =>
										setShowPass(!showPass)
									}
									disabled={isLoading}
								>
									{showPass ? (
										"👁"
									) : (
										<img
											src={eyeHideIcon}
											alt="Сховати"
										/>
									)}
								</button>
							</div>
							{errors.password && (
								<small>{errors.password.message}</small>
							)}
						</div>
					</div>
						<p className={styles.forgotPass}>Забули пароль?</p>

						<div className={styles.errorsBlock} />

						<div className={styles.actions}>
							<div className={styles.buttons}>
							<button
								type="button"
								className={styles.btnCancel}
							>
								СКАСУВАТИ
							</button>
							<button
								type="submit"
								className={styles.btnSubmit}
							>
								ЗАРЕЄСТРУВАТИСЯ
							</button>
							</div>
						</div>
				</form>
			</div>
		</div>

	);
}
