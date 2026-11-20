export default function PromoBanner() {
  return (
    <div className=" flex flex-col justify-center text-center min-h-[100dvh]">
      <div
        className="flex flex-col gap-12 
      border-black border-2 py-30 mx-80  bg-amber-50/70 "
      >
        <h3 className=" text-black text-8xl font-bold"> Limited Offer</h3>
        <div className="flex flex-col gap-3 text-3xl ">
          <div className="flex flex-col gap-4">
            <p className="text-3xl font-black text-gray-800">
              Get 15% off your first order
            </p>
            <p className="text-2xl ">
              Create a free account in seconds and unlock an instant discount on
              anything in the store.
            </p>
          </div>
          <button
            className="bg-black text-white self-center px-8 py-3 cursor-pointer 
        hover:scale-98
        hover:bg-black/70
        transition-transform duration-200
        mt-8"
          >
            Claim Discount
          </button>
        </div>
      </div>
    </div>
  );
}
