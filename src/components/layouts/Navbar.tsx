import { useState } from "react";
import Logo from "../elements/Logo";
import Menu from "../fragments/Menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed inset-x-0 top-0 bg-white">
      <nav className="custom-container container-px flex items-center justify-between py-7">
        <Logo />
        <Menu className="hidden grow md:flex md:justify-between" />
        <div className="md:hidden" onClick={handleToggleMenu}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
            <path d="M3 4H21V6H3V4ZM9 11H21V13H9V11ZM3 18H21V20H3V18Z"></path>
          </svg>
        </div>
      </nav>
      <div className={`absolute top-0 h-screen w-full ${isOpen ? "translate-x-0" : "-translate-x-full"} bg-white/5 backdrop-blur-xs transition-transform duration-150 md:hidden`} onClick={handleToggleMenu}>
        <div className={`h-full w-3/4 overflow-auto bg-slate-900 px-3 pt-16 pb-10 transition-transform duration-500 ease-in-out sm:w-2/4 sm:px-6 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <Menu />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
