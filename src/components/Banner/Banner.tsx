import bannerImg from "../../assets/banner-stack.png";
const Banner = () => {
  return (
    <div className="max-w-7xl mx-auto lg:flex justify-between items-center lg:mt-24">
      <div>
        <h2 className="text-6xl font-bold">
          Build Your Ideal <span className="bg-linear-to-r from-[#FF5722] via-[#D81B7E] to-[#7C3AED] bg-clip-text text-transparent">Development Stack</span>
        </h2>
        <p className="">
          Explore frontend, backend, database, and tooling options, compare them
          side by side, and put together the stack that fits your next project.
        </p>
        <div>
          <button>Explore Technologies</button>
          <button>Learn More</button>
        </div>
      </div>
      <div className="w-2/4">
        <img src={bannerImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
