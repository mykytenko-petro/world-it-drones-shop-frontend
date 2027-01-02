import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRegisterMutation } from "../../api/authApi";
import styles from "./Common.module.css";
import { PasswordField } from "../components/PasswordField";

interface RegisterFormValues {
	firstName: string;
	email: string;
	password: string;
	passwordConfirm: string;
}

interface RegistrationFormProps {
	formId: string;
	onSuccess?: () => void;
}

export function RegistrationForm({ formId, onSuccess }: RegistrationFormProps) {
	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<RegisterFormValues>({ mode: "onTouched" });

	const [registerUser, { isLoading }] = useRegisterMutation();
	const [serverError, setServerError] = useState<string | null>(null);

	async function onSubmit(data: RegisterFormValues) {
		if (isLoading) return;
		setServerError(null);

		try {
			const { passwordConfirm: _, ...payload } = data;
			await registerUser(payload).unwrap();
			onSuccess?.();
		} catch (err: unknown) {
			const message =
				typeof err === "object" &&
				err !== null &&
				"data" in err &&
				typeof (err as { data?: { message?: unknown } }).data
					?.message === "string"
					? (err as { data: { message: string } }).data.message
					: "Помилка реєстрації. Спробуйте ще раз.";
			setServerError(message);
		}
	}

	return (
		<form id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
			<div className={styles.form}>
				<div className={styles.field}>
					<label htmlFor={`${formId}-name`}>Ім&apos;я</label>
					<input
						id={`${formId}-name`}
						type="text"
						placeholder="Введіть ім'я"
						disabled={isLoading}
						{...register("firstName", {
							required: "Введіть ім'я",
						})}
					/>
					{errors.firstName && <small>{errors.firstName.message}</small>}
				</div>

				<div className={styles.field}>
					<label htmlFor={`${formId}-email`}>Email</label>
					<input
						id={`${formId}-email`}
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

				<PasswordField
					id={`${formId}-password`}
					label="Пароль"
					placeholder="Введіть пароль"
					disabled={isLoading}
					error={errors.password?.message}
					registration={register("password", {
						required: "Введіть пароль",
						minLength: {
							value: 8,
							message: "Мінімум 8 символів",
						},
					})}
				/>

				<PasswordField
					id={`${formId}-password-confirm`}
					label="Підтвердження пароля"
					placeholder="Повторіть пароль"
					disabled={isLoading}
					error={errors.passwordConfirm?.message}
					registration={register("passwordConfirm", {
						required: "Повторіть пароль",
						validate: (val) =>
							val === watch("password") || "Паролі не збігаються",
					})}
				/>

				{serverError && (
					<div className={styles.errorsBlock}>
						<small>{serverError}</small>
					</div>
				)}
			</div>
		</form>
	);
}
