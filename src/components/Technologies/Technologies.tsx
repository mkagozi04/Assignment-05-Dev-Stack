import { use, useState } from "react";
import type { ITechnology } from "../../type";
import Technology from "../Technology/Technology";
import Stack from "../Stack/Stack";

interface ITechnologiesProps {
  technologiesPromise: Promise<ITechnology[]>;
}

const Technologies = ({ technologiesPromise }: ITechnologiesProps) => {
  const technologiesData = use(technologiesPromise);
  const [stackCart, setStackCart] = useState<ITechnology[]>([]);

  return (
    <div className="border-b-2 border-b-gray-200">
        <div className="inter-font max-w-7xl mx-auto pb-20">
      <h2 className="font-extrabold text-4xl mb-2">
        Explore the{" "}
        <span className="bg-linear-to-r from-[#EC4899] to-[#8B5CF6] bg-clip-text text-transparent">
          Technologies
        </span>
      </h2>
      <p className="primary-text">
        Pick one technology per category to build your ideal stack.
      </p>

      <div className="mt-10 grid lg:grid-cols-12 grid-cols-1">
        <div className="lg:col-span-9 lg:grid lg:grid-cols-3 gap-3.5">
          {technologiesData.map((technology) => (
            <Technology
              key={technology.id}
              technology={technology}
              stackCart={stackCart}
              setStackCart={setStackCart}
            ></Technology>
          ))}
        </div>

        <div className="lg:col-span-3 lg:ml-4 mt-7 lg:mt-0">
          <Stack stackCart={stackCart} setStackCart={setStackCart}></Stack>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Technologies;
