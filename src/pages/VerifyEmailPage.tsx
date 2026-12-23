import { useEffect } from "react"
import { Link, useSearchParams } from "react-router"
import { useMeQuery, useVerifyEmailMutation } from "../api/baseApi"

export function VerifyEmailPage() {
	const [params] = useSearchParams()
	const token = params.get("token")

	const [verifyEmail, { isSuccess, isError }] = useVerifyEmailMutation()
	const { refetch } = useMeQuery()

	useEffect(() => {
		if (!token) return
		verifyEmail({ token }).unwrap().then(() => refetch())
	}, [token])

	if (!token) {
		return (
			<div>
				<p>У посиланні немає токена підтвердження.</p>
				<Link to="/">На головну</Link>
			</div>
		)
	}

	if (isError) {
		return (
			<div>
				<p>Посилання застаріло або вже використане.</p>
				<Link to="/">На головну</Link>
			</div>
		)
	}

	if (!isSuccess) {
		return <p>Підтверджуємо пошту...</p>
	}

	return (
		<div>
			<h2>Акаунт успішно створено!</h2>
			<Link to="/">Перейти на сайт</Link>
		</div>
	)
}
