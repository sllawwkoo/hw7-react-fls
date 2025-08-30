import { useEffect, useState } from "react";
import styles from "./ProductDetails.module.scss";
import apiRoutes from "../../api/apiRoutes";
import frontRoutes from "../../routes/frontRoutes";
import Loader from "../../components/Loader/Loader";
import Error from "../../components/Erorr/Erorr";
import { Link, useParams } from "react-router";

function ProductDetails() {
	const { id } = useParams();
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);

	useEffect(() => {
		fetch(apiRoutes.getProductById(id))
			.then((res) => {
				if (!res.ok) throw new Error();
				return res.json();
			})
			.then(setProduct)
			.catch(() => setError(true))
			.finally(() => setLoading(false));
	}, [id]);

	if (loading)
		return (
			<div className={styles.loader}>
				<Loader />
			</div>
		);

	if (error || !product) return <Error />;

	return (
		<div className={styles.details}>
			<div className={styles.imageWrapper}>
				<img
					src={product.imageUrl}
					alt={product.name}
					className={styles.image}
				/>
			</div>
			<div className={styles.info}>
				<h1 className={styles.title}>{product.name}</h1>
				<p className={styles.description}>
					{product.description || "Опис цього товару буде доступний скоро."}
				</p>
				<p className={styles.price}>{product.price} ₴</p>
				<Link
					to={frontRoutes.pages.shop}
					className={styles.backBtn}
				>
					⬅️ Назад до магазину
				</Link>
			</div>
		</div>
	);
}

export default ProductDetails;
