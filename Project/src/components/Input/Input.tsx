import styles from "./Input.module.scss"

interface InputProps {
    id: string
    type: string
    name: string
    placeholder?: string
    logo?: React.ReactNode
    autoComplete?: string
    error?: string
}

const Input = ({ id, type, name, placeholder, logo, autoComplete, error }: InputProps) => {
    return (
        <div className={`${styles.input} ${error ? styles.input__error : ''}`}>
            <input className={styles.input__field} id={id} type={type} name={name} placeholder={placeholder} autoComplete={autoComplete || "off"} />
            <div className={styles.input__logo}>{logo}</div>
            {error && <span className={styles.input__error}>{error}</span>}
        </div>
    )
}

export default Input