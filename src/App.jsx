import "./App.css";
import { useState } from "react";

function App() {
  const [producto, setProducto] = useState("");
  const [valor, setValor] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const total = Number(valor) * Number(cantidad);

    if (Number(cantidad) > 3) {
      setResultado({
        producto,
        total: total * 0.9,
        descuento: true,
      });
    } else {
      setResultado({
        producto,
        total,
        descuento: false,
      });
    }
  };

  return (
    <div className="app">
      <h1>Componente Datos</h1>

      <div className="contenedor">
        <div className="card">
          <label>Nombre Producto</label>
          <input
            type="text"
            value={producto}
            onChange={(e) => setProducto(e.target.value)}
          />

          <label>Valor</label>
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
          />

          <label>Cantidad</label>
          <input
            type="number"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />

          <button onClick={calcular}>Resultado</button>
        </div>

        <div className="card">
          <h2>Componente Resultado</h2>

          {resultado ? (
            <>
              <p>
                <strong>Producto:</strong> {resultado.producto}
              </p>

              <p>
                <strong>Total a pagar:</strong> $
                {resultado.total}
              </p>

              <p
                className={
                  resultado.descuento
                    ? "descuento"
                    : "sin-descuento"
                }
              >
                {resultado.descuento
                  ? "Tiene descuento del 10%"
                  : "No tiene descuento"}
              </p>
            </>
          ) : (
            <p>Ingrese los datos y presione Resultado.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;