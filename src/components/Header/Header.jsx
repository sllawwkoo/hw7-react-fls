import styles from "./Header.module.scss";
import frontRoutes from "../../routes/frontRoutes";
import { NavLink } from "react-router";
import { useMediaQuery } from "react-responsive";
import { useState } from "react";
import IconMenu from "./components/IconMenu";

function Header() {
	const menu = [
		{ id: 1, title: "Головна", link: frontRoutes.pages.home },
		{ id: 2, title: "Магазин", link: frontRoutes.pages.shop },
		{ id: 3, title: "Правила оплати", link: frontRoutes.pages.payment },
		{ id: 4, title: "Контакти", link: frontRoutes.pages.contacts },
	];

	const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
	const [isOpen, setIsOpen] = useState(false);

	const handleClickToggleMenu = () => {
		setIsOpen((prevIsOpen) => !prevIsOpen);
	};

	const renderMenu = menu.map((item) => {
		return (
			<li
				key={item.id}
				className={styles.menu__item}
			>
				<NavLink
					to={item.link}
					className={({ isActive }) =>
						`${styles.menu__link} ${isActive ? styles.active : ""}`
					}
					onClick={isMobile ? handleClickToggleMenu : undefined}
				>
					{item.title}
				</NavLink>
			</li>
		);
	});

	return (
		<header className={styles.header}>
			<div className={styles.container}>
				<div className={styles.logo}>STORE</div>
				<nav className={`${styles.menu} ${isOpen ? styles.open_menu : ""}`}>
					<ul className={styles.menu__list}>{renderMenu}</ul>
				</nav>
				{isMobile && (
					<IconMenu
						isOpen={isOpen}
						onOpenMenu={handleClickToggleMenu}
					/>
				)}
			</div>
		</header>
	);
}

export default Header;
