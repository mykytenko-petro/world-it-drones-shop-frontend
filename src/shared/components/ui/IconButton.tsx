import styles from "./IconButton.module.css";

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function IconButton({ children, ...props }: IconButtonProps) {
	return (
		<button type="button" className={styles.iconButton} {...props}>
			{children}
		</button>
	);
}
