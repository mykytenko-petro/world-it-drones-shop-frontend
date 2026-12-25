import {
	type KeyboardEvent,
	type MouseEvent,
	type ReactNode,
	useEffect,
	useRef,
} from "react";

interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;

		if (isOpen) {
			dialog.showModal();
		} else {
			dialog.close();
		}
	}, [isOpen]);

	const handleClick = (e: MouseEvent<HTMLDialogElement>) => {
		if (e.target === ref.current) {
			onClose();
		}
	};

	const handleKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
		if (e.key === "Escape") {
			onClose();
		}
	};

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
		>
			{children}
		</dialog>
	);
}
