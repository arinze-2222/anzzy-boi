import { useState } from "react";
import { FaTwitter, FaFacebookF, FaYoutube, FaInstagram, FaSearch } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import piLogo from '../assets/piLogo.png';
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [Open, setOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [open, setopen] = useState(false);
  const [openn, setopenn] = useState(false);
  

  return (
    <nav className=" text-white px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-screen-full flex-wrap mx-auto flex items-center justify-between fixed left-0 top-0 z-50 bg-purple-900 w-full h-15 px-4 sm:px-6 lg:px-8 shadow-sm">
        
        {/* Logo */}
        <a href="https://corefirstnet.com/et/Pi-Network.png">
          <div className="flex items-center space-x-1 ml-1 whitespace-nowrap">
          <img src={piLogo} alt="Pi Logo" className="w-10 h-10" />
          <span className="text-orange-300 font-bold text-xl sm:text-xl">Pi <span className="text-orange-300 font-light">Network</span></span>
        </div>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-3 text-sm md:text-base font-medium">
          <button onClick={() => setopen(!open)}>
            <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-600">Pi Blockchain<MdKeyboardArrowDown />
              <div className="relative inline-block text-left">

                {open && (
                <div className="absolute left-5 mt-8 w-48 rounded-lg shadow-lg bg-gray-700 z-50">
                  <ul className="py-2 text-gray-200 text-sm font-light">
                    <li>
                      <a href="https://minepi.com/pi-blockchain/pi-node/" 
                        className="block px-4 py-2 hover:bg-gray-500 rounded">Pi Node
                      </a>
                    </li>
                    <li>
                      <a href="https://blockexplorer.minepi.com/" 
                        className="block px-4 py-2 hover:bg-gray-500 rounded">Pi BlockExplorer
                      </a>
                    </li>
                    <li>
                      <a href="https://minepi.com/white-paper/" 
                        className="block px-4 py-2 hover:bg-gray-500 rounded">Pi Whitepaper
                      </a>
                    </li>
                  </ul>
                </div>
                )}
              </div>
            </li>
          </button>
          <button onClick={() => setopenn(!openn)}>
            <li className="flex items-center gap-1 cursor-pointer hover:text-yellow-600">Developers <MdKeyboardArrowDown />
              <div className="relative inline-block text-left">

                {openn && (
                <div className="absolute left-5 mt-8 w-48 rounded-lg shadow-lg bg-gray-700 z-50">
                  <ul className="py-2 text-gray-200 text-sm font-light">
                    <li>
                      <a href="https://minepi.com/developers/pi-hackathon/" 
                        className="block px-4 py-2 hover:bg-gray-500 rounded">Pi Hackathon
                      </a>
                    </li>
                  </ul>
                </div>
                )}
              </div>
            </li>
          </button>
          <a href="https://corefirstnet.com/et/about/index.html">
            <li className="hover:text-yellow-600">About us</li>
          </a>
          <a href="https://corefirstnet.com/et/blog/index.html">
            <li className="hover:text-yellow-600">Blog</li>
          </a>
          <a href="https://corefirstnet.com/et/support/index.html">
            <li className="hover:text-yellow-600">Support</li>
          </a>
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex items-center space-x-3 text-gray-300 text-base">
          <a href="https://twitter.com/PiCoreTeam">
            <p className="hover:animate-bounce cursor-pointer w-5 h-5">
              <FaTwitter className="w-full h-full" />
            </p>
          </a>
          <a href="https://www.facebook.com/PiCoreTeam/">
            <p className="hover:animate-bounce cursor-pointer ">
              <FaFacebookF className="w-full h-full" />
            </p>
          </a>
          <a href="https://www.youtube.com/c/PiCoreTeam">
            <p className="hover:animate-bounce cursor-pointer w-5 h-5">
              <FaYoutube className="w-full h-full" />
            </p>
          </a>
          <a href="https://www.instagram.com/pi_network/">
            <p className="hover:animate-bounce cursor-pointer w-5 h-5">
              <FaInstagram className="w-full h-full" />
            </p>
          </a>
        </div>



        <div className="text-2xl font-extralight text-gray-300">
          {/* <FaSearch className="h-5 w-5"/> */}
  
          <div className="relative">
            {/* Search Icon */}
            <button onClick={() => setShowSearch(!showSearch)}>
              <FaSearch className="text-white text-xl cursor-pointer" />
            </button>

            {/* Search Input */}
            {/* <div className="inset-y-0">
              {showSearch && (
              <input
                type="text"
                placeholder="Search..."
                className="absolute top-12 right-4 bg-gray-200 text-black px-4 py-2 rounded-full shadow-md w-300 sm:w-300"/>
              )}
            </div> */}
          </div>
        </div>


        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!Open)} className="md:hidden cursor-pointer">
          {Open ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {Open && (
        <div className="md:hidden mt-15 top-0 left-0 text-center fixed z-50 bg-purple-700 w-full border-b-8 rounded-b-2xl">
          <ul className="space-y-4 flex flex-col justify-center items-center font-bold pt-5">
            <a href="https://blockexplorer.minepi.com/">
              <li>Pi Blockchain</li>
            </a>
            <a href="https://corefirstnet.com/et/developer-ambassador/index.html">
              <li>Developers</li>
            </a>
            <a href="https://corefirstnet.com/et/about/index.html">
              <li>About us</li>
            </a>
            <a href="https://corefirstnet.com/et/blog/index.html">
              <li>Blog</li>
            </a>
            <a href="https://corefirstnet.com/et/support/index.html">
              <li>Support</li>
            </a>
          </ul>
          <div className="flex justify-center space-x-4 text-lg mt-10 pb-6 text-gray-400">
            <a href="https://twitter.com/PiCoreTeam">
              <FaTwitter />
            </a>
            <a href="https://www.facebook.com/PiCoreTeam/">
              <FaFacebookF />
            </a>
            <a href="https://www.youtube.com/c/PiCoreTeam">
              <FaYoutube />
            </a>
            <a href="https://www.instagram.com/pi_network/">
              <FaInstagram />
            </a>
          </div>
        </div>
      )}
     
    </nav>
    
  );
}
