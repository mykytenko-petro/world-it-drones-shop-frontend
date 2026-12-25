import { useState } from "react";
import styles from "./HeaderMain.module.css";
import logoheaderImg from "../../../assets/images/header/logoheader.png";
import bagImg from "../../../assets/images/header/bag.png";
import notifImg from "../../../assets/images/header/notif.png";
import personImg from "../../../assets/images/header/person.png";
import { AuthModal } from "../../../features/auth/ui/modals/AuthModal";
import { useGetMeQuery } from "../../../features/auth/api/authApi";
import { RegisterForm } from "../../../features/auth/components/RegisterForm";

export function Header() {
	const [isAuthOpen, setIsAuthOpen] = useState(false);

	useGetMeQuery();

	const [isRegisterOpen, setIsRegisterOpen] = useState(false);
	return (
		<>
			<div className={styles.allheader}>
				<div className={styles.headerdiv}>
					<div className={styles.threeinf}>
						<div className={styles.info}>КАТАЛОГ</div>
						<div className={styles.info}>ПРО НАС</div>
						<div className={styles.info}>КОНТАКТИ</div>
					</div>
					<div className={styles.headerlogo}>
						<img src={logoheaderImg} />
					</div>
					<div className={styles.bagpersdiv}>
						<div className={styles.bagdiv}>
							<img className={styles.bagicon} src={bagImg} />
							<img className={styles.notif} src={notifImg} />
							<span className={styles.notif}>1</span>
						</div>
						<button
							type="button"
							onClick={() => setIsAuthOpen(true)}
						>
							<img
								className={styles.personicon}
								src={personImg}
								style={{ cursor: "pointer" }}
							/>
						</button>
					</div>
					<button
						type="button"
						onClick={() => setIsRegisterOpen(true)}
						style={{
							background: "none",
							border: "none",
							cursor: "pointer",
						}}
						aria-label="Відкрити вікно реєстрації"
					>
						{<img className={styles.personicon} src={personImg} />}
					</button>
					{isRegisterOpen && (
						<RegisterForm
							onClose={() => setIsRegisterOpen(false)}
						/>
					)}
				</div>
			</div>

			{isAuthOpen && <AuthModal onClose={() => setIsAuthOpen(false)} />}
		</>
	);
}
