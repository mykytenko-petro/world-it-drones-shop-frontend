import styles from "./Common.module.css";

export default function RegistrationForm() {
	return (
		<form noValidate>
			<div className={styles.formA}>
				<div className={styles.field}>
					<label>Ім&apos;я</label>
					<input
						type="text"
						placeholder="Введіть ім'я"
					/>
				</div>

				<div className={styles.field}>
					<label>Email</label>
					<input
						type="email"
						placeholder="Введіть email"
					/>
				</div>

				<div className={styles.field}>
					<label>Пароль</label>
					<div className={styles.passBox}>
						<input
							type="password"
							placeholder="Введіть пароль"
						/>
						<button
							type="button"
						>
						</button>
					</div>
				</div>

				<div className={styles.field}>
					<label>Підтвердження пароля</label>
					<div className={styles.passBox}>
						<input
							type="password"
							placeholder="Повторіть пароль"
						/>
				</div>
				<a className={styles.loginLinl}>
					Вже є акаунт? Увійти
				</a>
			</div>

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
			
			</div>
		</form>
	);
}
