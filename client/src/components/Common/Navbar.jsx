import {
  LucideShoppingCart,
  Search,
  ShoppingBag,
  ShoppingBagIcon,
  ShoppingBasket,
  ShoppingBasketIcon,
  User,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="container mx-auto flex items-center justify-between p-4">
        {/* left logo */}
        <div>
          <Link to={"/"} className="text-2xl font-medium">
            Habit .
          </Link>
        </div>
        <div className="flex gap-8">
          <Link
            to={"#"}
            className="text-gray-700 hover:text-black text-sm font-medium uppercase"
          >
            Men
          </Link>
          <Link
            to={"#"}
            className="text-gray-700 hover:text-black text-sm font-medium uppercase"
          >
            Women
          </Link>
          <Link
            to={"#"}
            className="text-gray-700 hover:text-black text-sm font-medium uppercase"
          >
            top wear
          </Link>
          <Link
            to={"#"}
            className="text-gray-700 hover:text-black text-sm font-medium uppercase"
          >
            buttom wear
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to={"profile"} className="hover:text-black">
            <User />
          </Link>
          <Link to={"profile"} className="hover:text-black">
            <LucideShoppingCart />
          </Link>
          <Search />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
