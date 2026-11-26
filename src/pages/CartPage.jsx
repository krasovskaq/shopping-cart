import { mockProducts } from "./ShopPage/products";
import { useOutletContext } from "react-router";
import { Trash2 } from "lucide-react";
export default function CartPage() {
  const { data, cart, setCart, addToCart, removeFromCart, removeItem } =
    useOutletContext();

  return (
    <section className="flex  gap-10 px-80 py-25  select-none font-main-2">
      {Object.keys(cart).length === 0 ? (
        <div className="flex w-full h-[70dvh] items-center">
          <h1 className=" flex-1 text-center text-5xl font-bold ">
            Your cart is empty!
          </h1>
        </div>
      ) : (
        <>
          <div className="flex flex-col flex-1 gap-8 max-w-[50%]  ">
            {Object.values(cart).map((product, index) => (
              <div
                key={product.id}
                className="flex  h-62.5 w-full border-2  hover:scale-102 transition:scale duration-200 hover:shadow-xl "
              >
                <img
                  className="block h-62.5 w-[28%] max-w-[280px]  py-3  px-5 object-contain  "
                  src={product.image}
                />
                <div className="flex flex-col justify-between  flex-1  px-5 py-5  border-l-2">
                  <div className="flex justify-between ">
                    <h4 className="text-xl font-bold ">{product.title}</h4>
                    <div className="flex flex-col gap-2 items-start self-end">
                      <span className="font-extrabold text-xl ">
                        {product.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Trash2
                      onClick={() =>
                        setCart((prev) => removeItem(prev, product))
                      }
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
            <button className="w-full py-2 bg-amber-200 font-bold  text-2xl cursor-pointer hover:scale-102 transition-transform duration-100 active:scale-98">
              Proceed to checkout
            </button>
            <div className="flex flex-col p-5 justify-between text-m  bg-amber-300 w-full h-48 bg-neutral-50">
              <div className="flex flex-col gap-2">
                <h3 className="font-bold text-2xl">Your cart</h3>
                <div className="flex justify-between ">
                  <span className="text-xl">Goods</span>
                  <span>
                    (
                    {Object.values(cart).reduce(
                      (sum, item) => sum + item.quantity,
                      0,
                    )}
                    )
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center text-2xl">
                <span className="font-bold ">Total: </span>
                <span className="font-bold">
                  {" "}
                  {Object.values(cart)
                    .reduce((sum, item) => sum + item.price * item.quantity, 0)
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
