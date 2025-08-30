import styles from "./ProductFilter.module.scss";

function ProductFilter({
	isMobile,
	selectedCategory,
	setSelectedCategory,
	categoriesProducts,
}) {
	return (
		<>
			{isMobile ? (
				<div className={styles.select}>
					<select
						value={selectedCategory}
						onChange={(e) => setSelectedCategory(e.target.value)}
					>
						{categoriesProducts.map((category) => (
							<option
								key={category.id}
								value={category.value}
							>
								{category.label}
							</option>
						))}
					</select>
				</div>
			) : (
				<div className={styles.filter}>
					{categoriesProducts.map((category) => (
						<button
							key={category.id}
							className={`${styles.button} ${
								selectedCategory === category.value ? styles.active : ""
							}`}
							onClick={() => setSelectedCategory(category.value)}
						>
							{category.label}
						</button>
					))}
				</div>
			)}
		</>
	);
}

export default ProductFilter;
