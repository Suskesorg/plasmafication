import footerBgImage from "@assets/2_1754979639246.png";
import plasmaLogoImage from "@assets/Plasma-logo-white_1754979733935.png";

export default function Footer() {
  return (
    <footer 
      className="relative bg-cover bg-center bg-no-repeat py-6 px-4"
      style={{ backgroundImage: `url(${footerBgImage})` }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Plasma Logo */}
        <div className="flex items-center">
          <img 
            src={plasmaLogoImage} 
            alt="Plasma Logo" 
            className="h-8 w-auto"
          />
        </div>
        
        {/* Right side - Made by text */}
        <div className="text-white text-sm">
          Made by{" "}
          <a 
            href="https://x.com/Omsuskes" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-300 transition-colors duration-200 underline"
          >
            @Omsuskes
          </a>
          {" "}for{" "}
          <a 
            href="https://x.com/PlasmaFDN" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-300 transition-colors duration-200 underline"
          >
            @PlasmaFDN
          </a>
        </div>
      </div>
    </footer>
  );
}