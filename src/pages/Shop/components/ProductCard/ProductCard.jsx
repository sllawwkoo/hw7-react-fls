import { Link } from "react-router";
import styles from "./ProductCard.module.scss";

function ProductCard({ product }) {
	return (
		<div className={styles.card}>
			{product.imageUrl && (
				<img
					src={product.imageUrl}
					alt={product.name}
					className={styles.image}
				/>
			)}
			<div className={styles.info}>
				<h3 className={styles.title}>{product.name}</h3>
				<p className={styles.price}>{product.price} ₴</p>
				<Link
					to={`/shop/${product.id}`}
					className={styles.button}
				>
					Детальніше
				</Link>
			</div>
		</div>
	);
}

export default ProductCard;
