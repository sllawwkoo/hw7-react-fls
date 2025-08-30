import { Routes, Route } from "react-router";
import Layout from "../layout/Layout";
import Home from "../pages/Home/Home";
import frontRoutes from "./frontRoutes";
import Shop from "../pages/Shop/Shop";
import Payment from "../pages/Payment/Payment";
import Contacts from "../pages/Contacts/Contacts";
import Page404 from "../pages/Page404/Page404";
import ProductDetails from "../pages/ProductDetails/ProductDetails";

function AppRoutes() {
	return (
		<Routes>
			<Route
				path={frontRoutes.pages.home}
				element={<Layout />}
			>
				<Route
					index
					element={<Home />}
				/>
				<Route path={frontRoutes.pages.shop}>
					<Route
						index
						element={<Shop />}
					/>
					<Route
						path=":id"
						element={<ProductDetails />}
					/>
				</Route>
				<Route
					path={frontRoutes.pages.payment}
					element={<Payment />}
				/>
				<Route
					path={frontRoutes.pages.contacts}
					element={<Contacts />}
				/>
				<Route
					path="*"
					element={<Page404 />}
				/>
			</Route>
		</Routes>
	);
}

export default AppRoutes;
