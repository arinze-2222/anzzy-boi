import piLogo from '../assets/piLogo.png';
export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-800 to-purple-950 text-white py-15 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        
        {/* Left Links */}
        <div className="flex flex-col gap-5 text-xl font-medium">
          <a href="https://minepi.com/white-paper/"
            className='hover:text-gray-400'>Pi Whitepaper
          </a>
          <a href="https://minepi.com/support/"
            className='hover:text-gray-400'>Support & FAQ
          </a>
          <a href="https://socialchain.app/tos"
            className='hover:text-gray-400'>Terms of Service
          </a>
        </div>

        {/* Middle Links */}
        <div className="flex flex-col gap-5 text-xl font-medium">
          <a href="https://socialchain.app/privacy"
            className='hover:text-gray-400'>Privacy Policy
          </a>
          <a href="https://socialchain.app/developer_terms"
            className='hover:text-gray-400'>Developer Terms of Use
          </a>
          <a href="https://minepi.com/pi-trademark-guidelines/"
            className='hover:text-gray-400'>Pi Trademark
          </a>
        </div>

        {/* Right Logo */}
        <div>
          <p className="flex items-center mt-4 md:mt-0 shadow-2xl">
          <img src={piLogo} alt="Pi Logo" className="h-20 md:h-30 w-20 md:w-30 " />
          <span className="text-4xl md:text-5xl font-bold text-orange-300">Pi <span className='text-4xl md:text-5xl font-normal text-orange-300'>Network</span></span>
        </p>
        </div>
      </div>
    </footer>
  );
};
