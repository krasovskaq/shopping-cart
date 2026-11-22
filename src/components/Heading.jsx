import { Link } from "react-router";
import { Search, ShoppingCart } from "lucide-react";
export default function Heading({ cart }) {
  return (
    <header className="select-none flex flex-row justify-between items-center px-80 py-10 font-heading-2 font-normal text-4xl border-b-3">
      <nav className="tracking-[4px]">
        <ul className="flex flex-row gap-10 text-black">
          <Link
            to="home"
            className="  after:bg-black/70 after:block after:h-[2px] after:scale-0 hover:after:scale-90 hover:text-black/70 after:transition-transform duration-300"
          >
            Home
          </Link>
          <Link
            to="shop"
            className="after:bg-black/70 after:block after:h-[2px] after:scale-0 hover:after:scale-90 hover:text-black/70 after:transition-transform duration-300"
          >
            Shop
          </Link>
        </ul>
      </nav>

      <div>Logo</div>

      <nav>
        <ul className="flex flex-row gap-10 cursor-pointer">
          <li className=" after:bg-black/70 after:block after:h-[2px] after:scale-0 hover:after:scale-70 hover:text-black/70 after:transition-transform duration-300 ">
            <Search className="stroke-black hover:stroke-black/80 pb-1.5 w-12 h-12" />
          </li>
          <li className=" after:bg-black/70 after:block after:h-[2px] after:scale-0 hover:after:scale-70 hover:text-black/70 after:transition-transform duration-300">
            <Link to="cart" className=" ">
              <ShoppingCart className="stroke-black hover:stroke-black/80  pb-1.5 w-12 h-12" />
              <span className="flex items-center justify-center absolute top-18 right-76 text-sm bg-amber-400 border-2 border-amber-400 w-6 h-6 rounded-2xl">
                {Object.values(cart).reduce(
                  (sum, item) => item.quantity + sum,
                  0,
                )}
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
