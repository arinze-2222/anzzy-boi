import piLogo from '../assets/piLogo.png';
import intprofile from '../public/intprofile.png'
import fireside from '../public/fireside.png';
import wallet from '../public/wallet2.png';
import brainstorm from '../public/brainstorm.png';
import minepi from '../public/mine.pi.png';
import blockchain from '../public/blockchain.png';
import develop from '../public/develop.png';
import kyc from '../public/kyc.png';
import chat from '../public/chat.png';
import profil from '../public/profile.png';
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  return(
    <div className=" min-h-screen flex flex-col items-center pb-8">
      <header className="bg-purple-700 w-full py-1 flex justify-center items-center fixed">
        <div className="flex items-center space-x-2">
          <h1 className="text-white text-lg sm:text-xl md:text-2xl font-semibold">
            Home
          </h1>
          <img
          src={piLogo}
          alt="Pi Logo"
          className="w-12 h-12 sm:w-12 sm:h-12 md:w-12 md:h-12"/>
        </div>
      </header>


      <div className="text-6xl text-orange-500 pt-20">
        <img src={piLogo} alt="piLogo" className='h-45 w-45'/>
      </div>
       {/* Heading */}
      <h1 className="text-lg text-orange-300 font-bold mb-6 text-center">
        Welcome to the Pi Browser
      </h1>

      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 w-full max-w-5xl px-4">
        {/* Fireside */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={fireside} alt="Fireside" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Fireside</span>
        </div>

        {/* Wallet */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={wallet} alt="Wallet" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Wallet</span>
        </div>

        {/* Brainstorm */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={brainstorm} alt="Brainstorm" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Brainstorm</span>
        </div>

        {/* Minepi */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={minepi} alt="Minepi" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Mine.pi</span>
        </div>

        {/* Blockchain */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={blockchain} alt="Blockchain" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Blockchain</span>
        </div>

        {/* Develop */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={develop} alt="Develop" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Develop</span>
        </div>

        {/* KYC */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={kyc} alt="KYC" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">KYC</span>
        </div>

        {/* Chat */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={chat} alt="Chat" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Chat</span>
        </div>

        {/* Profile */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={profil} alt="Profile" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Profile</span>
        </div>

        {/* Int. Profile */}
        <div className="flex flex-col items-center space-y-2">
          <button
          onClick={() => navigate("/Wallet")}>
            <img src={intprofile} alt="IntProfile" className="w-12 h-12 object-contain hover:scale-110 border border-purple-900 rounded-xl cursor-pointer" />
          </button>
          <span className="text-sm text-gray-700">Int.Profile</span>
        </div>
      </div>

      {/* Button */}
      <button
      onClick={() => navigate("/Wallet")}>
        <div className="mt-8">
        <p className="bg-purple-900 text-white px-6 py-4 rounded-lg shadow-sm hover:bg-purple-700 transition cursor-pointer hover:scale-105">
          Explore the Testnet Ecosystem
        </p>
      </div>
      </button>

    </div>
  )
}