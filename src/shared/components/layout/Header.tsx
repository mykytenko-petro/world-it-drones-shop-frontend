import { useState } from "react";
import { Link } from "react-router";
import CartIcon from "../../../assets/icons/header/cart.svg?react";
import UserIcon from "../../../assets/icons/header/user.svg?react";
import logoheaderImg from "../../../assets/images/header/logoheader.png";
import { AuthModal } from "../../../features/auth/ui/modals/AuthModal";
import { Modal } from "../../ui/Modal/Modal";
import { IconButton } from "../ui/IconButton";
import styles from "./HeaderMain.module.css";

export function Header() {
	const [isAuthOpen, setIsAuthOpen] = useState(false);
	const closeAuth = () => setIsAuthOpen(false);

	return (
		<>
			<div className={styles.header}>
				<nav className={styles.pageLinkContainer}>
					<Link to="/">КАТАЛОГ</Link>
					<Link to="/">ПРО НАС</Link>
					<Link to="/">КОНТАКТИ</Link>
				</nav>

				<Link to="/" className={styles.headerlogo}>
					<img src={logoheaderImg} />
				</Link>

				<nav className={styles.iconContainer}>
					<IconButton>
						<CartIcon />
					</IconButton>

					<IconButton
						aria-label="Авторизація"
						onClick={() => setIsAuthOpen(true)}
					>
						<UserIcon />
					</IconButton>
				</nav>
			</div>

			<Modal isOpen={isAuthOpen} onClose={closeAuth} title="Авторизація">
				<AuthModal onClose={closeAuth} />
			</Modal>
		</>
	);
}
