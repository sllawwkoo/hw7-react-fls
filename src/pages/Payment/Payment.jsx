import styles from "./Payment.module.scss";

function Payment() {
	return (
		<div className={styles.container}>
			<div className={styles.payment}>
				<h2>Правила оплати 💳</h2>
				<p>Оплата здійснюється наступними способами:</p>
				<ul>
					<li>При отриманні товару</li>
					<li>Переказ на картку</li>
					<li>Записати у зошит (для своїх 😉)</li>
				</ul>
			</div>
		</div>
	);
}

export default Payment;
