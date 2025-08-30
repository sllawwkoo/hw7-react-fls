import { useEffect, useState } from "react";
import styles from "./Shop.module.scss";
import apiRoutes from "../../api/apiRoutes";
import Loader from "../../components/Loader/Loader";
import Error from "../../components/Erorr/Erorr";
import ProductList from "./components/ProductList/ProductList";
import { useMediaQuery } from "react-responsive";
import ProductFilter from "./components/ProductFilter/ProductFilter";

function Shop() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	const [selectedCategory, setSelectedCategory] = useState("all");

	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });

	const categoriesProducts = [
		{
			id: 1,
			value: "all",
			label: "всі товари",
		},
		{
			id: 2,
			value: "smartphone",
			label: "телефони",
		},
		{
			id: 3,
			value: "watch",
			label: "смарт-годинники",
		},
		{
			id: 4,
			value: "laptop",
			label: "ноутбуки",
		},
	];

	const filteredProducts =
		selectedCategory === "all"
			? products
			: products.filter((product) => product.type === selectedCategory);

	useEffect(() => {
		fetch(apiRoutes.productsList)
			.then((res) => {
				if (!res.ok) throw new Error();
				return res.json();
			})
			.then(setProducts)
			.catch(() => setError(true))
			.finally(() => setLoading(false));
	}, []);

	if (loading)
		return (
			<div className={styles.loader}>
				<Loader />
			</div>
		);

	if (error) return <Error />;

	return (
		<div className={styles.shop}>
			<div className={styles.container}>
				<h1>Продукти Apple 🍏</h1>
				<ProductFilter
					isMobile={isMobile}
					selectedCategory={selectedCategory}
					setSelectedCategory={setSelectedCategory}
					categoriesProducts={categoriesProducts}
				/>
				<ProductList products={filteredProducts} />
			</div>
		</div>
	);
}

export default Shop;
