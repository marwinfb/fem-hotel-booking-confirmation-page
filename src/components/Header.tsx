import Logo from "./Logo";
import Nav from "./Nav";

const Header = () => {
  return (
    <header className="border-b border-neutral-400">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo />
          <Nav />
        </div> 
      </div>
    </header>
  );
};

export default Header;
