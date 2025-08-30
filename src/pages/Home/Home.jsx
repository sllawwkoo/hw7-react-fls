import styles from "./Home.module.scss";

function Home() {
	return (
		<div className={styles.home}>
			<div className={styles.container}>
				<h1>Ласкаво просимо до STORE 🍏</h1>
				<p>
					Це магазин для тих, хто любить стиль, простоту та продукти Apple. Ми
					працюємо тоді, коли нам хочеться 😎
				</p>
				<ul>
					<li>⚡ Доставка швидка</li>
					<li>🛠 Тільки оригінальні товари</li>
					<li>☕ Відповідаємо на питання після кави</li>
				</ul>
			</div>
		</div>
	);
}

export default Home;
