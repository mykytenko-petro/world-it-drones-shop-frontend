import { useForm } from "react-hook-form";
import { useLoginMutation } from "../../api/authApi";
import styles from "./Common.module.css";
import { PasswordField } from "../components/PasswordField";

interface AuthorizationFormValues {
	email: string;
	password: string;
}

interface AuthorizationFormProps {
	formId: string;
	onSuccess?: () => void;
}

export default function AuthorizationForm({
	formId,
	onSuccess,
}: AuthorizationFormProps) {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<AuthorizationFormValues>({ mode: "onTouched" });

	const [loginUser, { isLoading, error }] = useLoginMutation();

	const onSubmit = async (data: AuthorizationFormValues) => {
		if (isLoading) return;

		try {
			await loginUser(data).unwrap();
			onSuccess?.();
		} catch (err) {
			console.error("Помилка входу:", err);
		}
	};

	return (
		<form id={formId} onSubmit={handleSubmit(onSubmit)} noValidate>
			<div className={styles.form}>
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
							value: 6,
							message: "Мінімум 6 символів",
						},
					})}
				/>

				<p className={styles.forgotPass}>Забули пароль?</p>

				{error && (
					<div className={styles.errorsBlock}>
						<small>Невірний email або пароль</small>
					</div>
				)}
			</div>
		</form>
	);
}
