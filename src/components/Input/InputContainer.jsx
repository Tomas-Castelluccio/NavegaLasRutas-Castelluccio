import { useState, useEffect } from "react";
import Input from "./Input";

function InputContainer() {
  const vehiculos = [
    "Mazda RX-7 Spirit R Type A (FD) '02",
    "Honda NSX Type R (NA1) '92",
    "Porsche 911 GT3 (996) '01",
    "BMW M3 (E46) '03",
    "Ferrari F430 '06",
    "Toyota Supra RZ (A80) '97",
  ];

  // estados
  const [busqueda, setBusqueda] = useState("");
  const [resultados, setResultados] = useState([]);

  //   funciones manejadoras
  function handleBusqueda(texto) {
    setBusqueda(texto);
  }
  //   efectos
  useEffect(() => {
    console.log("SE MONTA EL COMPONENTE");
    if (busqueda.trim().length < 3) {
      setResultados([]);
      console.log("Ingresa al menos tres caracteres....");
      return;
    }
    const filtrados = vehiculos.filter((vehiculo) =>
      vehiculo.toLowerCase().includes(busqueda.toLowerCase()),
    );

    setResultados(filtrados);
  }, [busqueda]);

  return (
    <div className='card border p-5'>
      <h2 className='text-2xl'>Contendor del Input</h2>
      <Input
        type='text'
        placeholder='Buscar...'
        onChange={handleBusqueda}
        value={busqueda}
      />
      <p>Vehículo a buscar: {busqueda}</p>
      <hr className='my-3' />
      {/* render condicional */}
      {resultados.length > 0 ? (
        <ul className='list'>
          {resultados.map((vehiculo, index) => (
            // key createAt
            <li className='list-row' key={index}>
              {vehiculo}
            </li>
          ))}
        </ul>
      ) : (
        <p>No se encontraron resultados</p>
      )}
    </div>
  );
}

export default InputContainer;
