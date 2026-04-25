import VkSVG from "./../../assets/svg/socials/vk.svg?react";
import YoutubeSVG from "./../../assets/svg/socials/youtube.svg?react";
// import OkSVG from "./../../assets/svg/socials/ok.svg?react";
import TgSVG from "./../../assets/svg/socials/tg.svg?react";
import LinSVG from "./../../assets/svg/socials/lin.svg?react";
import styles from "./Socials.module.scss"
import { Container } from "../Container/Container";

const linksArr = [
    { id: 1, name: "VK", src: "https://t.me/Parent_I", icon: <VkSVG className={styles.socials__svg} /> },
    { id: 2, name: "youtube", src: "https://t.me/Parent_I", icon: <YoutubeSVG className={styles.socials__svg} /> },
    // { id: 3, name: "ok.ru", src: "https://t.me/Parent_I", icon: <OkSVG className={styles.socials__svg} /> },
    { id: 4, name: "telegram", src: "https://t.me/Parent_I", icon: <TgSVG className={styles.socials__svg} /> },
    { id: 5, name: "linkedin", src: "https://www.linkedin.com/in/maksim-kozyrev-ab7982292/", icon: <LinSVG className={styles.socials__svg} /> },
]

const Socials = () => {
    return (
        <div className={styles.socials}>
            <Container>
                <ul className={styles.socials__list}>
                    {linksArr.map((link) => (
                        < li className={styles.socials__item} key={link.id} >
                            <a className={styles.socials__link} href={link.src}>{link.icon}</a>
                        </li>
                    ))}
                </ul >
            </Container>
        </div>
    )
}

export default Socials