import styles from "./Page404.module.scss";
import frontRoutes from "../../routes/frontRoutes";
import { Link } from "react-router";

function Page404() {
	return (
		<div className={styles.wrapper}>
			<div className={styles.content}>
				<h1 className={styles.title}>404</h1>
				<p className={styles.text}>Ой! Такої сторінки не існує 🚀</p>
				<Link
					to={frontRoutes.navigate.home}
					className={styles.button}
				>
					На головну
				</Link>
			</div>
		</div>
	);
}

export default Page404;
