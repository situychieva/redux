import { useState, useEffect, useRef } from "react";

function ComponentB({ store }) {
  const [count, setCount] = useState(store.getState().count);
  const [subscribed, setSubscribed] = useState(true);

  const unsubscribeRef = useRef(null);

  useEffect(() => {
    unsubscribeRef.current = store.subscribe(() => {
      setCount(store.getState().count);
    });

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, [store]);

  function handleUnsubscribe() {
    if (unsubscribeRef.current) {
      unsubscribeRef.current(); 
      unsubscribeRef.current = null;
      setSubscribed(false);
    }
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: 8 }}>
      <h2>Component B {!subscribed && <span>(unsubscribed)</span>}</h2>
      <p>Count: {count}</p>
      <button onClick={() => store.dispatch({ type: "INCREMENT" })}>
        Increment
      </button>
      <button onClick={() => store.dispatch({ type: "DECREMENT" })}>
        Decrement
      </button>
      <button onClick={handleUnsubscribe} disabled={!subscribed}>
        Unsubscribe
      </button>
    </div>
  );
}

export default ComponentB;
