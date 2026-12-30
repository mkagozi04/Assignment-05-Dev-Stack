import { GiHamburgerMenu } from "react-icons/gi";
import navLogo from "../../assets/logo-text.png";
const Navbar = () => {
  return (
    <nav className="border-2 border-b-gray-300 inter-font">
      <div className="max-w-7xl mx-auto lg:py-5 py-3 px-3 flex justify-between items-center">
        <div className="order-2 lg:order-1">
          <img src={navLogo} alt="DevStack" />
        </div>
        {/* Hamburger Icon */}
        <div className="lg:hidden order-1">
          <GiHamburgerMenu className="text-2xl cursor-pointer" />
        </div>
        <div className="hidden lg:block lg:order-2">
          <ul className="flex gap-3 primary-text">
            <li>
              <a className="text-[#DB2777] font-semibold" href="">
                Home
              </a>
            </li>
            <li>
              <a href="#">Technologies</a>
            </li>
            <li>
              <a href="#">Projects</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>
        <div className="flex gap-4 order-3 lg:order-3">
          <button className="cursor-pointer primary-text">Sign In</button>
          <button className="bg-[#DB2777] text-white rounded-full px-5 py-1.5 cursor-pointer">
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
