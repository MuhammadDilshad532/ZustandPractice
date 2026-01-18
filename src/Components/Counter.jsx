import useCounterStore from "../Store/CounterStore";

const Counter = () => {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className=" text-center mt-5">
      <h1>Zustand Counter</h1>
      <h2>{count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement} className="p-10">
        -
      </button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default Counter;
