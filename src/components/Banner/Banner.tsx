import bannerImg from "../../assets/banner-stack.png";
const Banner = () => {
  return (
    <div className="inter-font max-w-7xl mx-auto lg:flex justify-between items-center mt-24 px-3 lg:px-0">
      <div>
        <div className="space-y-7 text-center">
          <h2 className="lg:text-6xl text-4xl lg:text-left font-bold">
            Build Your Ideal{" "}
            <span className="bg-linear-to-r from-[#FF5722] via-[#D81B7E] to-[#7C3AED] bg-clip-text text-transparent">
              Development Stack
            </span>
          </h2>
          <p className="primary-text">
            Explore frontend, backend, database, and tooling options, compare
            them side by side, and put together the stack that fits your next
            project.
          </p>
        </div>
        <div className="flex gap-4 mt-10">
          <button className="cursor-pointer bg-linear-to-r from-[#F97316] to-[#EC4899] px-5 py-2 rounded-xl text-white">
            Explore Technologies
          </button>
          <button className="cursor-pointer border border-gray-300 px-11 rounded-xl">
            Learn More
          </button>
        </div>
      </div>
      <div className="lg:w-2/4">
        <img src={bannerImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
