import CardWrapper from "./CardWrapper";

function UserCard({ product }) {
  return (
    <CardWrapper>
      <h2 className='text-2xl font-bold'>Porsche 911 GT3 '01</h2>
      <p>Precio: $180000000</p>
      <p>Descripcion: V6 Trasero, Naturalmente Aspirado y tracción trasera</p>
      <button className='btn btn-info'>Comprar</button>
    </CardWrapper>
  );
}

export default UserCard;
