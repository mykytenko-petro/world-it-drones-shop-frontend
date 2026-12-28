import styles from "./Button.module.css";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
	children,
	type = "button",
	className = "",
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={`${styles.button} ${className}`.trim()}
			{...props}
		>
			{children}
		</button>
	);
}
