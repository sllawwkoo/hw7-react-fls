import styles from "./Footer.module.scss";

function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<p>© {new Date().getFullYear()} STORE. Всі права захищені.</p>
				<p className={styles.made}>Made with ❤️ by Freelance Dev</p>
			</div>
		</footer>
	);
}

export default Footer;
