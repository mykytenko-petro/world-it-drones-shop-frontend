import { useEffect } from "react"
import { Link, useSearchParams } from "react-router"
import { useMeQuery, useVerifyEmailMutation } from "../shared/api/baseApi"
import XItem from "../shared/components/icons/XIcon"

export function VerifyEmailPage() {
	const [params] = useSearchParams()
	const token = params.get("token")

	const [verifyEmail, { isSuccess, isError }] = useVerifyEmailMutation()
	const { refetch } = useMeQuery()

	useEffect(() => {
		if (!token) return
		verifyEmail({ token }).unwrap().then(() => refetch())
	}, [token, verifyEmail, refetch])

	let text = "Підтверджуємо пошту..."
	let btnText = ""

	if (!token) {
		text = "У посиланні немає токена підтвердження."
		btnText = "На головну"
	} else if (isError) {
		text = "Посилання застаріло або вже використане."
		btnText = "На головну"
	} else if (isSuccess) {
		text = "Акаунт успішно створено!"
		btnText = "Перейти на сайт"
	}

	return (
		<div className="backdrop">
			<div className="modal">
				<div className="modal-top">
					<h2>Реєстрація</h2>
					<Link to="/" className="close-btn" aria-label="Закрити">
						<XItem></XItem>
					</Link>
				</div>
				<p>{text}</p>
				{btnText && (
					<Link to="/" className="modal-btn">
						{btnText}
					</Link>
				)}
			</div>
		</div>
	)
}
