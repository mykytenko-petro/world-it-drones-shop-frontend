import { useState } from "react";
import { Link } from "react-router";
import CartIcon from "../../../assets/icons/header/cart.svg?react";
import UserIcon from "../../../assets/icons/header/user.svg?react";
import logoheaderImg from "../../../assets/images/header/logoheader.png";
import { AuthModal } from "../../../features/auth/ui/modals/AuthModal";
import { Button } from "../ui/Button";
import styles from "./HeaderMain.module.css";

interface HeaderProps{
	variant: Variant
}

type Variant = "BlackWords" | "GreyWords" | "OneLink"

export function Header(props: HeaderProps) {
	const [isAuthOpen, setIsAuthOpen] = useState(false); 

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
					<Button>
						<CartIcon />
					</Button>

					<Button onClick={() => setIsAuthOpen(true)}>
						<UserIcon />
					</Button>
				</nav>
			</div>

			<AuthModal
				isOpen={isAuthOpen}
				onClose={() => setIsAuthOpen(false)}
			/>
		</>
	);
}
