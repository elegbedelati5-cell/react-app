import { FaBars} from "react-icons/fa";
import "../../styles/Global/header.css";
import { useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { Link } from "react-router-dom";

const Header = ({ username }) => {
  const handleLoginClick = () => {
    console.log("i clicked on THIS");
  };

  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleShowMobileMenu = () => {
      setShowMobileMenu(true)
  };

  const handleCloseMobileMenu = () => {
      setShowMobileMenu(false)
  };

  return (
    <header className="w-screen overflow-x-hidden">
      {/* desktop header */}
      <div className="hidden bg-yellow-300 w-full lg:flex justify-between items-center py-3 px-5 overflow-x-hidden">
        <div className="text-2xl font-bold">
          Geeks Arena
        </div>
        <div className="menu">
         <Link to='/blog'>Blog</Link>
         <Link to='/users' className="font-bold text-purple-500">Users</Link>
         <Link to='/contacts'>Contacts</Link>
          <div className="name">Welcome, {username}</div>
          <div>Reach out</div>
          <div onClick={handleLoginClick}>Log in</div>
        </div>
      </div>

      {/* mobile header */}

      <div className="flex lg:hidden items-center justify-between py-2 px-5 shadow-md shadow-slate-200 ">
        <div className="text-2xl font-bold">Geeks Arena</div>

        <FaBars size={30} color="" onClick={handleShowMobileMenu}/>
      </div>

      {/* mobile menu */}
      <div
        className={
          showMobileMenu === true
            ? "fixed top-0 left-0 flex lg:hidden flex-col gap-7 w-screen h-screen bg-appCyan/30"
            : "hidden"}>
              <div className="bg-appCyan w-[70%] h-full flex flex-col gap-10">
                  <div className="flex items-center justify-between p-5 text-3xl font-semibold text-black">
                    <h1>Hi there</h1>

                     <IoMdCloseCircle size={30} onClick={handleCloseMobileMenu} className="cursor-pointer "/>
                  </div>
                 
              </div>
            </div>
    </header>
  );
};

export default Header;
