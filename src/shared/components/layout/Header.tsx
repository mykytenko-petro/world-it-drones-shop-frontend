import { useState } from "react";
import { useGetMeQuery } from "../../api/userApi";
import styles from "./HeaderMain.module.css";
import logoheaderImg from "../../../assets/images/header/logoheader.png";
import bagImg from "../../../assets/images/header/bag.png";
import notifImg from "../../../assets/images/header/notif.png";
import personImg from "../../../assets/images/header/person.png";
import { Authorisation } from "../../../features/auth/ui/modals/AuthModal";

export function Header() {
	const [isAuthOpen, setIsAuthOpen] = useState(false);
	useGetMeQuery();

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
						<img
							className={styles.personicon}
							src={personImg}
							onClick={() => setIsAuthOpen(true)}
							style={{ cursor: "pointer" }}
						/>
					</div>
				</div>
			</div>

			{isAuthOpen && <Authorisation onClose={() => setIsAuthOpen(false)} />}
		</>
	);
}
