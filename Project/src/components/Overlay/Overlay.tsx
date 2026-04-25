import type { ReactNode } from 'react';
import styles from './Overlay.module.scss'

interface OverlayProps {
    children: ReactNode,
    onClose: () => void,
}

const Overlay = ({ children, onClose }: OverlayProps) => {

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
};

export default Overlay;