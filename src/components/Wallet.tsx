import piLogo from '../assets/piLogo.png';
import wallet from '../assets/wallet.png';
import { useState } from "react";
export default function Wallet() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const correctPassphrase = "22"; // Replace with real one
  
  const handleUnlock = () => {
    if (!input.trim()) {
      setError("Invalid Passphrase");
      setIsUnlocked(false);
    } else if (input !== correctPassphrase) {
        setError("Invalid Passphrase");
        setIsUnlocked(false);
    } else {
        setError("");
        setIsUnlocked(true);
    }
    };
   return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      
      <nav className="fixed top-0 left-0 w-full bg-purple-700 text-white px-4 py-1 flex justify-center items-center z-10">
      
        <img src={wallet} alt="wallet" className="w-13 h-13 sm:w-13 sm:h-13 md:w-13 md:h-13" />
        
       <h2 className="text-white text-lg sm:text-lg md:text-xl font-semibold">
          Wallet
        </h2>

        <img src={piLogo} alt="pi" className="w-11 h-11 sm:w-11 sm:h-11 md:w-11 md:h-11" />
      
      </nav>

      <div className="bg-white p-10 w-full max-w-md pt-20">

        <h1 className="text-xl font-semibold text-center mb-5">
          Unlock Pi Wallet
        </h1>

        {!isUnlocked ? (
        <div className=''>
          <textarea
          placeholder="Enter your 24-word passphrase here"value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full h-60 p-3 border rounded-xl border-gray-300 focus:outline-none focus:ring-1 focus:ring-purple-900 mb-6"
        />

        <div className="flex flex-col gap-3">
          {error && <p className="text-red-500 text-center justify-center text-sm">{error}</p>}
          
          <button 
          onClick={handleUnlock}
          className="w-full border border-purple-600 text-purple-900 hover:text-white py-2 rounded-xl hover:bg-purple-500 transition cursor-pointer">
            Unlock With Passphrase
          </button>
          
          <button className="w-full bg-purple-900 text-white py-2 rounded-xl hover:bg-purple-700 transition cursor-pointer">
            Unlock With Fingerprint
          </button>
          
        </div>

        <p className="text-sm text-gray-600 mt-6">
          As a non-custodial wallet, your wallet passphrase is exclusively accessible only to you. Recovery of passphrase is currently impossible.
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Lost your passphrase?{' '}
          <span className="text-purple-600 hover:underline">
            <a href="#">
              You can create a new wallet
            </a>
          </span>, but all your assets in your previous wallet will be inaccessible.
        </p>
        </div>
        ) : (
        <body className="bg-white min-h-screen flex items-center justify-center">

          <div className="max-w-md w-full text-center space-y-6">

            <p className="text-gray-800">
              Please provide a valid 24-word phrase to unlock your Pi wallet.
              <span className="block text-red-500 text-sm font-medium mt-2">
                The phrase you provided is invalid.
              </span>
            </p>

            <button 
            
            className="bg-purple-700 hover:bg-purple-800 text-white font-medium py-1 px-12 rounded-full transition cursor-pointer">
              Try Again
            </button>
 
            <div className='pt-10'>
              <p className="text-sm text-gray-600">
              As a non-custodial wallet, your wallet passphrase is exclusively accessible only to you.
              Recovery of passphrase is currently impossible.
            </p>

            <p className="text-sm text-gray-600">
              Lost your passphrase?
              <a href="#" 
                className="text-blue-600 hover:underline">
                You can create a new wallet
              </a>, but all your π in your previous wallet will be inaccessible.
            </p>
            </div>
          </div>
        </body>
       )}
      </div>
    </div>
  );
}
