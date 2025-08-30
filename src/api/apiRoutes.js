// const URL = "http://localhost:5000";
const URL = "https://hw7-backend-fls.onrender.com";

export default {
	productsList: `${URL}/api/products`,
	addProduct: `${URL}/api/products`,
	getUpdateProductLink: (id) => `${URL}/api/products/${id}`,
	getProductById: (id) => `${URL}/api/products/${id}`,
	getDeleteProductLink: (id) => `${URL}/api/products/${id}`,
};
