import styles from "./Button.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ children, className = "", ...props }: ButtonProps) {
	return (
		<button type="button" className={`${styles.button} ${className}`.trim()} {...props}>
			{children}
		</button>
	);
}
