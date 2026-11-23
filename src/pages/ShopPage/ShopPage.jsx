import { mockProducts } from "./products";
import { useOutletContext } from "react-router";
import { Search, ShoppingCart } from "lucide-react";
export default function ShopPage() {
  const { cart, setCart, addToCart, removeFromCart } = useOutletContext();

  return (
    <section className="py-25 px-80 select-none">
      <div className="w-full grid grid-cols-[repeat(auto-fit,360px)]  gap-x-[clamp(0.5rem,2vw,1.5rem)] gap-y-[18px] ">
        {mockProducts.map((product) => {
          if (product.inStock) {
            return (
              <div
                key={product.id}
                className=" flex flex-col border-2 border-black w-[360px] h-[480px] hover:scale-102 transition:scale duration-200 hover:shadow-xl"
              >
                <img
                  src={product.title}
                  className=" block w-full h-70 object-cover"
                />
                <div className="flex flex-col flex-1 justify-between py-4 px-4  ">
                  <span className="text-xs bg-neutral-200 text-neutral-900 rounded-xs  font-bold p-1.5 self-start">
                    {product.category}
                  </span>
                  <h4 className="text-xm font-bold">{product.title}</h4>
                  <div className=" flex flex-1 items-center justify-between">
                    <span className="text-xl font-bold ">{product.price}</span>
                    <span className="line-through text-gray-400">
                      {product.oldPrice}
                    </span>
                  </div>

                  {cart[product.id] ? (
                    <div className="flex justify-between items-center  h-[40px] text-xm font-bold text-xl ">
                      <button
                        className="flex cursor-pointer items-center justify-center h-full w-5 active:scale-85 transition-transform duration-100"
                        onClick={() => removeFromCart(product)}
                      >
                        -
                      </button>

                      <span className="self-center">
                        {cart[product.id].quantity}
                      </span>
                      <button
                        className="flex items-center justify-center cursor-pointer  h-full  w-5 active:scale-85 transition-transform duration-100"
                        onClick={() => addToCart(product)}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className="cursor-pointer font-bold  py-2 bg-amber-300 text-xm "
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            );
          }
        })}
      </div>
    </section>
  );
}
