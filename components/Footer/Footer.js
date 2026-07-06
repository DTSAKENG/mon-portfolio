import styles from "./Footer.module.css"

export default function Footer({children}){
   return(
    <footer className={styles.footer}>
        <div>© {new Date().getFullYear()} DTSAKENG ORSANE.</div>
        <div className={styles.links}>
            <a href="https://fr-fr.facebook.com/" target="_blank">facebook</a>
            <a href="https://github.com/aurelienec" target="_blank">github</a>
            <a href="https://www.linkedin.com/in/john-doe/" target="_blank">LinkedIn</a>
        </div>
   </footer>
   );
}
