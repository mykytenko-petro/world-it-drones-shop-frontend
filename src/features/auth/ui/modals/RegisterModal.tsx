import { useState } from "react";
import { useForm } from "react-hook-form";
import eyeHideIcon from "../../../assets/images/auth/eye-hide.png";
import ModalCloseButton from "../../../assets/images/auth/ModalCloseButton.png";
import styles from "./Common.module.css";
import { useRegisterMutation } from "../../api/authApi";

interface RegisterFormValues {
	name: string;
	email: string;
	password: string;
	passwordConfirm: string;
}

export function Regist({ onClose }: { onClose?: () => void }) {
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<RegisterFormValues>({ mode: "onTouched" });

	const [registerUser, { isLoading }] = useRegisterMutation();
	const [showPass, setShowPass] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [sentEmail, setSentEmail] = useState<string | null>(null);
	const [serverError, setServerError] = useState<string | null>(null);

	async function onSubmit(data: RegisterFormValues) {
		if (isLoading) return;
		setServerError(null);

		try {
			await registerUser(data).unwrap();
			setSentEmail(data.email);
		} catch (err: any) {
			setServerError(
				err?.data?.message || "Помилка реєстрації. Спробуйте ще раз.",
			);
		}
	}
	return (
		<div className={styles.modalOverlay}>
			<div className={styles.modalBox}>
				{sentEmail ? (
					<>
						<div className={styles.modalTop}>
							<h2>Перевірте пошту</h2>
							<button type="button" onClick={onClose}>
								<img src={ModalCloseButton} alt="Закрити" />
							</button>
						</div>

						<div className={styles.field}>
							<p>
								Ми надіслали лист із підтвердженням на{" "}
								<strong>{sentEmail}</strong>. Перейдіть за
								посиланням у листі, щоб завершити реєстрацію.
							</p>
						</div>

						<div className={styles.actions}>
							<div className={styles.buttons}>
								<button
									type="button"
									className="btn-submit"
									onClick={onClose}
								>
									Зрозуміло
								</button>
							</div>
						</div>
					</>
				) : (
					<>
						<div className={styles.modalTop}>
							<h2>
								<span>Авторизація / </span>Реєстрація
							</h2>
							<button
								type="button"
								onClick={onClose}
								disabled={isLoading}
							>
								<img src={ModalCloseButton} alt="Закрити" />
							</button>
						</div>

						<form onSubmit={handleSubmit(onSubmit)} noValidate>
							<div className={styles.formA}>
								<div className={styles.field}>
									<label>Ім&apos;я</label>
									<input
										type="text"
										placeholder="Введіть ім'я"
										disabled={isLoading}
										{...register("name", {
											required: "Введіть ім'я",
										})}
									/>
									{errors.name && (
										<small>{errors.name.message}</small>
									)}
								</div>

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

								<div className={styles.field}>
									<label>Підтвердження пароля</label>
									<div className={styles.passBox}>
										<input
											type={
												showConfirm
													? "text"
													: "password"
											}
											placeholder="Повторіть пароль"
											disabled={isLoading}
											{...register("passwordConfirm", {
												required: "Повторіть пароль",
												validate: (val) =>
													val === watch("password") ||
													"Паролі не збігаються",
											})}
										/>
										<button
											type="button"
											onClick={() =>
												setShowConfirm(!showConfirm)
											}
											disabled={isLoading}
										>
											{showConfirm ? (
												"👁"
											) : (
												<img
													src={eyeHideIcon}
													alt="Сховати"
												/>
											)}
										</button>
									</div>
									{errors.passwordConfirm && (
										<small>
											{errors.passwordConfirm.message}
										</small>
									)}
								</div>
								<a className={styles.loginLinl}>
									Вже є акаунт? Увійти
								</a>

								{serverError && (
									<div className={styles.field}>
										<small>{serverError}</small>
									</div>
								)}
							</div>
							<div className={styles.actions}>
								<div className={styles.buttons}>
									<button
										type="button"
										className={styles.btnCancel}
										onClick={onClose}
										disabled={isLoading}
									>
										Скасувати
									</button>
									<button
										type="submit"
										className={styles.btnSubmit}
										disabled={isLoading}
									>
										{isLoading ? (
											<span className={styles.spinner} />
										) : (
											"Зареєструватися"
										)}
									</button>
								</div>
								<p className={styles.terms}>
									При вході або реєстрації, я підтверджую
									згоду з умовами{" "}
									<a href="/terms">публічного договору</a>
								</p>
							</div>
						</form>
					</>
				)}
			</div>
		</div>
	);
}
