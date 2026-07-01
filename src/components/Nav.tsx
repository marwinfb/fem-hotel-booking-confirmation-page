import BurgerMenu from "../assets/images/icon-menu.svg";

const Nav = () => {
  return (
    <nav>
      <button className="p-1.5 border border-neutral-400 rounded-sm flex items-center justify-center" aria-label="Menu">
        <img src={BurgerMenu} alt="Menu" width={20} height={20} />
      </button>
    </nav>
  );
};

export default Nav;
