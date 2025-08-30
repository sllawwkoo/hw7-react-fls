import styles from "./IconMenu.module.scss";
function IconMenu({isOpen, onOpenMenu}) {
	return (
		<button
			className={`${styles.icon_menu} ${isOpen ? styles.open_menu : ""}`}
			onClick={onOpenMenu}
		>
			<span></span>
		</button>
	);
}

export default IconMenu;
