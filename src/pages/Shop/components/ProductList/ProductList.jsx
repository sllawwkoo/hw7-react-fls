import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.scss";

function ProductList({products}) {
	return ( 
		<div className={styles.products}>
			{products?.map((product) => (
				<ProductCard product={product} key={product.id}/>
			))}
		</div>
	 );
}

export default ProductList;