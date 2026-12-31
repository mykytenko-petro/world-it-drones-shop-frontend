import { useState } from "react";
import styles from "./Common.module.css";
import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../api/authApi";
import eyeHideIcon from "../../../../assets/images/auth/eye-hide.png";

interface AuthorizationFormValues {
	email: string;
	password: string;
}

export default function AuthorizationForm({ onClose }: { onClose?: () => void }) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<AuthorizationFormValues>({ mode: "onTouched" });

	const [loginUser, { isLoading, error }] = useLoginMutation();
	const [showPass, setShowPass] = useState(false);

	const onSubmit = async (data: AuthorizationFormValues) => {
		try {
			await loginUser(data).unwrap();
			onClose?.();
		} catch (err) {
			console.error("Помилка входу:", err);
		}
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)} noValidate>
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
					{errors.email && <small>{errors.email.message}</small>}
				</div>

				<div className={styles.field}>
					<label>Пароль</label>
					<div className={styles.passBox}>
						<input
							id="password"
							type={showPass ? "text" : "password"}
							placeholder="Введіть пароль"
							disabled={isLoading}
							{...register("password", {
								required: "Введіть пароль",
								minLength: {
									value: 6,
									message: "Мінімум 6 символів",
								},
							})}
						/>
						<button
							type="button"
							onClick={() => setShowPass(!showPass)}
							disabled={isLoading}
						>
							{showPass ? (
								"👁"
							) : (
								<img src={eyeHideIcon} alt="Сховати" />
							)}
						</button>
					</div>
					{errors.password && (
						<small>{errors.password.message}</small>
					)}
				</div>
							<p className={styles.forgotPass}>Забули пароль?</p>
			</div>

			<div className={styles.errorsBlock}>
				{error && <small>Невірний email або пароль</small>}
			</div>

			<div className={styles.actions}>
				<div className={styles.buttons}>
					<button
						type="button"
						className={styles.btnCancel}
						onClick={onClose}
						disabled={isLoading}
					>
						СКАСУВАТИ
					</button>
					<button
						type="submit"
						className={styles.btnSubmit}
						disabled={isLoading}
					>
						{isLoading ? "ВХІД..." : "УВІЙТИ"}
					</button>
				</div>
			</div>
		</form>
	);
}
// 			<p className={styles.forgotPass}>Забули пароль?</p>

// 			<div className={styles.errorsBlock} />

// 			<div className={styles.actions}>
// 				<div className={styles.buttons}>
// 				<button
// 					type="button"
// 					className={styles.btnCancel}
// 				>
// 					СКАСУВАТИ
// 				</button>
// 				<button
// 					type="submit"
// 					className={styles.btnSubmit}
// 				>
// 					ЗАРЕЄСТРУВАТИСЯ
// 				</button>
// 				</div>
// 			</div>
// 		</form>

// 	);
// }
