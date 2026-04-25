import Overlay from '../Overlay/Overlay';
import styles from './VideoModal.module.scss';
import CloseLogo from '../../assets/svg/close.svg?react'
import { useRef, useState } from 'react';

interface VideoModalProps {
    trailerUrl: string
    onClose: () => void
}

const VideoModal = ({ trailerUrl, onClose }: VideoModalProps) => {
    const [showControls, setShowControls] = useState(false)
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)

    const handleShowControls = () => {
        setShowControls(true);
        clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setShowControls(false), 2000);
    }

    const getEmbedUrl = (url: string) => {
        if (!url) return '';
        let videoId = '';
        if (url.includes('youtube.com/watch?v=')) {
            videoId = url.split('v=')[1]?.split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1]?.split('?')[0];
        }
        return `https://www.youtube.com/embed/${videoId}`
    };

    const embedUrl = getEmbedUrl(trailerUrl);

    return (
        <Overlay onClose={onClose}>
            <div className={styles.video}
                onMouseMove={handleShowControls}
                onTouchStart={handleShowControls}
                onClick={handleShowControls}
            >
                {showControls && (
                    <button className={styles.video__btn} onClick={onClose} type="button"><CloseLogo /></button>
                )}
                <div className={styles.video__controls}
                    onMouseMove={handleShowControls}
                    onTouchStart={handleShowControls}
                    onClick={handleShowControls}>
                    <iframe
                        className={styles.video__iframe}
                        src={embedUrl}
                        title="YouTube trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </div>
        </Overlay>
    )
}

export default VideoModal;
