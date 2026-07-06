import styles from "./Tag.module.css"

export default function Tag({ children, isDark }) {
  return (
    <span className={`${styles.tag} ${isDark ? styles.dark : ''}`}>
      {children}
    </span>
  )
}