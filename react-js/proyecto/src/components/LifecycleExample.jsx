import { useState, useEffect } from "react";

export default function LifecycleExample() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("El componente se montó");

    return () => {
      console.log("El componente se desmontó");
    };
  }, []);

  useEffect(() => {
    console.log("El componente se actualizó");
  }, [counter]);

  return (
    <div>
      <h2>Ejemplo de ciclo de vida</h2>

      <p>Contador: {counter}</p>

      <button onClick={() => setCounter(counter + 1)}>
        Aumentar
      </button>
    </div>
  );
}

