import { BrowserRouter, Route, Routes } from 'react-router'
import { Header } from '../shared/components/layout/Header'
import { VerifyEmailPage } from '../pages/VerifyEmailPage'

export default function App() {
	return (
		<BrowserRouter>
			<Header />
			<Routes>
				<Route path="/auth/verify-email" element={<VerifyEmailPage />} />
			</Routes>
		</BrowserRouter>
	)
}
