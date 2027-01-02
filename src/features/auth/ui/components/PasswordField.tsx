import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import eyeHideIcon from "../../../../assets/images/auth/eye-hide.png";
import eyeIcon from "../../../../assets/images/auth/eye.png";
import { Button } from "../../../../shared/components/ui/Button";
import commonStyles from "../forms/Common.module.css";
import styles from "./PasswordField.module.css";

interface PasswordFieldProps {
	id?: string;
	label: string;
	placeholder: string;
	disabled?: boolean;
	error?: string;
	registration: UseFormRegisterReturn;
}

export function PasswordField({
	id,
	label,
	placeholder,
	disabled,
	error,
	registration,
}: PasswordFieldProps) {
	const [showPassword, setShowPassword] = useState(false);

	return (
		<div className={commonStyles.field}>
			<label htmlFor={id}>{label}</label>
			<div className={styles.passBox}>
				<input
					id={id}
					type={showPassword ? "text" : "password"}
					placeholder={placeholder}
					disabled={disabled}
					{...registration}
				/>
				<Button
					onClick={() => setShowPassword((prev) => !prev)}
					disabled={disabled}
					aria-label={
						showPassword ? "Сховати пароль" : "Показати пароль"
					}
				>
					<img
						src={showPassword ? eyeIcon : eyeHideIcon}
						alt={showPassword ? "Сховати" : "Показати"}
					/>
				</Button>
			</div>
			{error && <small>{error}</small>}
		</div>
	);
}
