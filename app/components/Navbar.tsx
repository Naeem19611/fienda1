"use client";
import { FiChevronDown } from 'react-icons/fi';
const Navbar: React.FC = () => {

  return (
    <header className="w-full">
      
      {/* --- 3. DESKTOP NAVIGATION --- */}
      <nav className="hidden md:block bg-white border-t border-b border-gray-200 py-3 font-serif">
        <ul className="flex justify-center gap-8 text-[11px] font-semibold tracking-[0.18em] text-gray-700 uppercase">
          <li className="hover:text-black cursor-pointer transition-all">Accueil</li>
          <li className="hover:text-black cursor-pointer transition-all">À propos</li>
          <li className="hover:text-black cursor-pointer transition-all">Produits</li>
          <li className="hover:text-black cursor-pointer flex items-center gap-1">
            Listes <FiChevronDown size={14} />
          </li>
          <li className="hover:text-black cursor-pointer flex items-center gap-1">
            Services <FiChevronDown size={14} />
          </li>
          <li className="hover:text-black cursor-pointer transition-all">Boutiques</li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;