import { Outlet } from "react-router";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

function Layout() {
	return (
		<div className="wrapper">
			<Header />
			<main className="main">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}

export default Layout;
