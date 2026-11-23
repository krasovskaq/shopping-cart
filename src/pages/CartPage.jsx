import { mockProducts } from "./ShopPage/products";
import { useOutletContext } from "react-router";
import { Trash2 } from "lucide-react";
export default function CartPage() {
  const { cart, setCart, addToCart, removeFromCart, removeItem } =
    useOutletContext();

  return (
    <section className="flex gap-10 px-80 py-25 select-none">
      <div className="flex flex-col flex-1 gap-8 max-w-[50%]  ">
        {Object.values(cart).map((product, index) => (
          <div
            key={product.id}
            className="flex gap-5 min-h-[250px] w-full border-2   hover:scale-102 transition:scale duration-200 hover:shadow-xl "
          >
            <img
              src={product.title}
              className="block min-h-full object-fit w-[30%] max-w-[280px]  bg-amber-0 border-r "
            />
            <div className="flex flex-col justify-between  flex-1  px-5 py-5  ">
              <div className="flex justify-between ">
                <h4 className="text-xl font-bold ">{product.title}</h4>
                <div className="flex flex-col gap-2 items-start self-end">
                  <span className="font-extrabold text-xl ">
                    {product.price}
                  </span>
                  <span className="line-through text-gray-400 ">
                    {product.oldPrice ? product.oldPrice : 1}
                  </span>
                </div>
              </div>

              <div className="flex justify-between">
                <Trash2
                  onClick={() => setCart((prev) => removeItem(prev, product))}
                  size={20}
                  className="flex items-center self-center h-8 cursor-pointer  active:scale-85 transition-transform duration-100"
                />
                <div className="w-[220px] flex justify-between items-center  font-extrabold   ">
                  <button
                    className="cursor-pointer text-2xl active:scale-85 transition-transform duration-100"
                    onClick={() => removeFromCart(product)}
                  >
                    -
                  </button>
                  <span>{product.quantity} </span>
                  <button
                    className="cursor-pointer text-2xl active:scale-85 transition-transform duration-100 "
                    onClick={() => addToCart(product)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 h-100 w-[30%]  rounded-2xl ">
        <button className="w-full py-2 bg-amber-200 font-bold  text-xl cursor-pointer hover:scale-102 transition-transform duration-100 active:scale-98">
          Proceed to checkout
        </button>
        <div className="flex flex-col p-5 justify-between text-m  bg-amber-300 w-full h-49 bg-neutral-50">
          <div className="flex flex-col ">
            <h3 className="font-bold mb-1 text-2xl">Your cart</h3>
            <div className="flex justify-between">
              <span>
                Goods (
                {Object.values(cart).reduce(
                  (sum, item) => sum + item.quantity,
                  0,
                )}
                )
              </span>
              <span className="font-bold">
                {Object.values(cart).reduce(
                  (sum, item) => sum + item.oldPrice * item.quantity,
                  0,
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Sale: </span>
              <span className="font-bold">
                {Object.values(cart).reduce(
                  (sum, item) =>
                    sum + (item.oldPrice - item.price) * item.quantity,
                  0,
                )}
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold text-2xl">Total: </span>
            <span className="font-bold">
              {" "}
              {Object.values(cart).reduce(
                (sum, item) => sum + item.price * item.quantity,
                0,
              )}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
