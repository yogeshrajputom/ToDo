import { useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="flex justify-between bg-gray-800 text-white relative">
            {/* Logo + Menu Icon */}
            <div className="logo flex justify-between items-center w-full">
                <span className="font-bold text-xl p-5 cursor-pointer hover:text-gray-400">
                    Todo
                </span>
                <span
                    className="text-2xl cursor-pointer sm:hidden block mx-4"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <IoClose /> : <IoMenu />}
                </span>
            </div>

            {/* Menu Links */}
            <ul
                className={`sm:flex gap-8 mr-9 items-center sm:static absolute bg-gray-800 sm:bg-transparent w-full sm:w-auto sm:py-0 py-4 sm:pl-0 pl-7 transition-all ease-in duration-500
        ${isOpen ? "top-16 opacity-100" : "top-[-400px] opacity-0 sm:opacity-100 sm:top-auto"} `}
            >
                <li className="sm:rounded-full w-fit cursor-pointer sm:hover:bg-gray-500 p-2">
                    Home
                </li>
                <li className="sm:rounded-full w-fit cursor-pointer sm:hover:bg-gray-500 p-2">
                    About
                </li>
                <li className="sm:rounded-full w-fit cursor-pointer sm:hover:bg-gray-500 p-2">
                    Contact
                </li>
                <li className="sm:rounded-full w-fit cursor-pointer sm:hover:bg-gray-500 p-2">
                    Feedback
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
