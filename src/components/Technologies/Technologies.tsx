import { use } from "react";
import type { ITechnology } from "../../type";
// import AiTechnology from "../Technology/AiTechnology";
import Technology from "../Technology/Technology";
import Stack from "../Stack/Stack";

interface ITechnologiesProps {
  technologiesPromise: Promise<ITechnology[]>;
}

const Technologies = ({ technologiesPromise }: ITechnologiesProps) => {
  const technologiesData = use(technologiesPromise);
  console.log(technologiesData);
  return (
    <div className="inter-font max-w-7xl mx-auto">
      <h2 className="font-extrabold text-4xl mb-2">
        Explore the{" "}
        <span className="bg-linear-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">
          Technologies
        </span>
      </h2>
      <p className="primary-text">
        Pick one technology per category to build your ideal stack.
      </p>

      <div className="mt-10 grid grid-cols-12">
        <div className="col-span-9 grid grid-cols-3 gap-3.5">
            {technologiesData.map((technology) => (
          <Technology key={technology.id} technology={technology}></Technology>
        ))}
        </div>
        <div className="col-span-3 ml-7">
            <Stack></Stack>
        </div>
      </div>

      {/* <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {technologiesData.map((technology) => (
        <AiTechnology key={technology.id} technology={technology}></AiTechnology>
        ))}
      </div> */}
    </div>
  );
};

export default Technologies;
