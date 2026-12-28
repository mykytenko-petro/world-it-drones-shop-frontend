import styles from "./Common.module.css";

export default function AuthorizationForm() {
	return (
		<form noValidate>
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
						{/* <img src={eyeImg} alt="Toggle password" /> */}
					</button>
				</div>
			</div>

			<p className={styles.forgotPass}>Забули пароль?</p>

			<div className={styles.errorsBlock} />

			<div className={styles.buttons}>
				
			</div>
		</form>
	);
}
