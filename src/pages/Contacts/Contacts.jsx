import styles from "./Contacts.module.scss";

function Contacts() {
	return (
		<div className={styles.container}>
			<div className={styles.contacts}>
				<h2>Контакти 📞</h2>
				<p>Нас дуже легко знайти:</p>
				<ul>
					<li>🚂 Потягом до Ужгорода</li>
					<li>🧓 Запитайте бабу Галю (вона дорогу покаже)</li>
					<li>📧 Email: store@apple-shop.com</li>
				</ul>
			</div>
		</div>
	);
}

export default Contacts;
