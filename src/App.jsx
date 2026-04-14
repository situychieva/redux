import { useRef } from "react";
import createStore from "./store/store";
import reducer, { initialState } from "./store/reducer";
import ComponentA from "./components/ComponentA";
import ComponentB from "./components/ComponentB";

function App() {
  const storeRef = useRef(null);
  if (!storeRef.current) {
    storeRef.current = createStore(reducer, initialState);
  }

  const store = storeRef.current;

  return (
    <div style={{ padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
      <h1>My Redux</h1>
      <ComponentA store={store} />
      <ComponentB store={store} />
    </div>
  );
}

export default App;
