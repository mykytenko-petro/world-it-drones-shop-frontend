import { useEffect, useRef } from "react"
import { Link, useSearchParams } from "react-router"
import { useMeQuery, useVerifyEmailMutation } from "../shared/api/baseApi"
import XItem from "../shared/components/icons/XIcon"
import styles from "./VerifyEmailPage.module.css"

export function VerifyEmailPage() {
	const [params] = useSearchParams()
	const token = params.get("token")
	const sentRef = useRef<string | null>(null)

	const [verifyEmail, { isSuccess, isError }] = useVerifyEmailMutation()
	const { refetch } = useMeQuery()

	useEffect(() => {
		if (!token || sentRef.current === token) return
		sentRef.current = token

		verifyEmail({ token })
			.unwrap()
			.then(() => refetch())
			.catch(() => {})
	}, [token, verifyEmail, refetch])

	let text = "Підтверджуємо пошту..."
	let btnText = ""
	let statusClass = ""

	if (!token) {
		text = "У посиланні немає токена підтвердження."
		btnText = "На головну"
		statusClass = styles.statusError
	} else if (isError) {
		text = "Посилання застаріло або вже використане."
		btnText = "На головну"
		statusClass = styles.statusError
	} else if (isSuccess) {
		text = "Акаунт успішно створено!"
		btnText = "Перейти на сайт"
		statusClass = styles.statusSuccess
	}

	return (
		<div className={styles.backdrop}>
			<div className={styles.modal}>
				<div className={styles.modalTop}>
					<h2>Реєстрація</h2>
					<Link to="/" className={styles.closeBtn} aria-label="Закрити">
						<XItem />
					</Link>
				</div>
				<p className={statusClass}>{text}</p>
				{btnText && (
					<Link to="/" className={styles.modalBtn}>
						{btnText}
					</Link>
				)}
			</div>
		</div>
	)
}
