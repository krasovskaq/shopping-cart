export default function HeroSection() {
  return (
    <section className="flex flex-col justify-center min-h-[calc(100dvh-133px)]">
      <div className="flex flex-col gap-20 leading-8 self-center">
        <h1 className="  font-bold text-8xl text-black  pl-2 w-full ">
          Everything you need, all in one place.
        </h1>
        <div className="flex flex-col gap-25">
          <p
            className="text-center self-center text-4xl w-355 break-normal leading-12 relative before:content-[''] before:absolute before:-z-10
      "
          >
            Discover thousands of everyday essentials, from tech gadgets to cozy
            home goods. Fast shipping, fair prices, and zero hassle.
          </p>
          <div className="flex gap-20 justify-between">
            <button
              className="bg-black text-white text-3xl cursor-pointer w-120  py-5 
          hover:scale-98 hover:bg-black/80 transition-scale duration-100"
            >
              Shop Now
            </button>
            <button className="bg-transparent text-black  border-black border-2  text-3xl  cursor-pointer  w-120  py-2  hover:bg-black/10  hover:scale-98 transition-scale duration-100">
              Explore New Arrivals
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
