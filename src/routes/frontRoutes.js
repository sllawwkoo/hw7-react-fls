export default {
	pages: {
		home: "/",
		shop: "/shop",
		payment: "/payment",
		contacts: "/contacts",
	},
	navigate: {
		home: "/",
		products: {
			list: "/shop",
			getDetailLink: (id) => `/shop/${id}`,
		},
	},
};
