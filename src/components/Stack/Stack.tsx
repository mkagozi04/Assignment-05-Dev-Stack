import type { Dispatch, SetStateAction } from "react";
import type { ITechnology } from "../../type";
import SelectedCard from "../SelectedCard/SelectedCard";

interface IStackProps {
  stackCart: ITechnology[];
  setStackCart: Dispatch<SetStateAction<ITechnology[]>>;
}
const Stack = ({ stackCart, setStackCart }: IStackProps) => {
  console.log(stackCart);
  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="card-body">
        <h2 className="text-xl font-bold">Your Stack</h2>
        {stackCart.length ? (
          <p className="primary-text">
            {stackCart.length} technologies selected.
          </p>
        ) : (
          <p className="primary-text">No technologies selected yet.</p>
        )}

        {stackCart.length ? (
          <div>
            {stackCart.map((selectedStack) => (
              <SelectedCard
                selectedStack={selectedStack}
                key={selectedStack.id}
              ></SelectedCard>
            ))}
            <div>
              <button className="btn btn-outline btn-error w-full hover:text-white">Remove All</button>
            </div>
          </div>
        ) : (
          <div className="card-body shadow-sm rounded-xl">
            <p className="primary-text text-center">Your stack is empty.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stack;
