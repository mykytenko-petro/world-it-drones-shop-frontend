import type { ReactNode } from "react";
import ReactModal from "react-modal";
import styles from "./Modal.module.css";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
    title: string;
}

export function Modal({
    isOpen,
    onClose,
    children,
    title,
}: ModalProps) {
    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onClose}
            className={styles.modal}
            overlayClassName={styles.overlay}
            contentLabel={title}
            shouldCloseOnOverlayClick={true}
            shouldCloseOnEsc={true}
        >
            {children}
        </ReactModal>
    );
}