import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
    return (
        <nav className="w-full bg-[#140024] py-5 flex justify-center">
  
  <div className="w-full max-w-6xl px-6 flex items-center justify-between">

    {/* LEFT */}
    <img
      src={logo}
      alt="logo"
      className="w-10 h-10 object-contain"
    />

    {/* RIGHT */}
    <ul className="flex items-center gap-20 text-gray-300 font-medium">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/experience">About</Link></li>
      <li><Link to="/projects">Lab</Link></li>
    </ul>

  </div>
</nav>
    );
};

export default Navbar;