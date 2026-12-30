const Stack = () => {
  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="card-body">
        <h2 className="text-xl font-bold">Your Stack</h2>
        <p className="primary-text">No technologies selected yet.</p>
        <div className="card-body shadow-sm rounded-xl">
          <p className="primary-text text-center">Your stack is empty.</p>
        </div>
      </div>
    </div>
  );
};

export default Stack;
