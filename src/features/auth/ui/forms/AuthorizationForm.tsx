// import { useState } from "react";
// import styles from "./Common.module.css";
// import { useForm } from "react-hook-form";
// import { useLoginMutation } from "../../api/authApi";
// import eyeHideIcon from "../../../../assets/images/auth/eye-hide.png";
// import ModalCloseButton from "../../../../assets/images/auth/ModalCloseButton.png";

// interface AuthorizationFormValues {
// 	email: string;
// 	password: string;
// }

// export default function AuthorizationForm({ onClose }: { onClose?: () => void }) {
// 	const {
// 			login,
// 			handleSubmit,
// 			watch,
// 			formState: { errors },
// 		} = useForm<AuthorizationFormValues>({ mode: "onTouched" });
	
// 		const [loginUser, { isLoading }] = useLoginMutation();
// 		const [showPass, setShowPass] = useState(false);
// 		const [serverError, setServerError] = useState<string | null>(null);
	
// 		async function onSubmit(data: AuthorizationFormValues) {
// 			if (isLoading) return;
// 			setServerError(null);
	
// 			try {
// 				await loginUser(data).unwrap();
// 				setSentEmail(data.email);
// 			} catch (err: any) {
// 				setServerError(
// 					err?.data?.message || "Помилка входу. Спробуйте ще раз.",
// 				);
// 			}
// 		}
	
// 	return (
// 		<form noValidate>
// 			<div className={styles.formA}>
// 				<div className={styles.field}>
// 					<label>Email</label>
// 					<input
// 						className={styles.input}
// 						id="email"
// 						type="email"
// 						placeholder="Введіть email"
// 					/>
// 				</div>

// 				<div className={styles.field}>
// 					<label>Пароль</label>
// 					<div className={styles.passBox}>
// 						<input
// 							type={
// 								showPass ? "text" : "password"
// 							}
// 							placeholder="Введіть пароль"
// 							disabled={isLoading}
// 							{...login("password", {
// 								required: "Введіть пароль",
// 								minLength: {
// 									value: 6,
// 									message:
// 										"Мінімум 6 символів",
// 								},
// 							})}
// 						/>
// 						<button
// 							type="button"
// 							onClick={() =>
// 								setShowPass(!showPass)
// 							}
// 							disabled={isLoading}
// 						>
// 							{showPass ? (
// 								"👁"
// 							) : (
// 								<img
// 									src={eyeHideIcon}
// 									alt="Сховати"
// 								/>
// 							)}
// 						</button>
// 					</div>
// 					{errors.password && (
// 						<small>{errors.password.message}</small>
// 					)}
// 				</div>

// 				<div className={styles.field}>
// 					<label>Пароль</label>
// 						<input
// 							className={styles.input}
// 							id="password"
// 							type="password"
// 							placeholder="Введіть пароль"
// 						/>
// 						<button type="button" className={styles.eye}>
// 							{/* <img src={eyeImg} alt="Toggle password" /> */}
// 						</button>
// 				</div>

// 				<p className={styles.forgotPass}>Забули пароль?</p>

// 				<div className={styles.errorsBlock} />

// 				<div className={styles.actions}>
// 					<div className={styles.buttons}>
// 					<button
// 						type="button"
// 						className={styles.btnCancel}
// 					>
// 						СКАСУВАТИ
// 					</button>
// 					<button
// 						type="submit"
// 						className={styles.btnSubmit}
// 					>
// 						ЗАРЕЄСТРУВАТИСЯ
// 					</button>
// 					</div>
// 				</div>
// 			</div> 
// 		</form>
// 	);
// }
