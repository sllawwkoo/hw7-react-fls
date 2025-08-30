import styles from "./Erorr.module.scss";

function Error() {
	return (
		<div className={styles.error}>
			<h1 className={styles.title}>Упс... 😬</h1>
			<p className={styles.text}>Сталася помилка під час завантаження даних.</p>
		</div>
	);
}

export default Error;
