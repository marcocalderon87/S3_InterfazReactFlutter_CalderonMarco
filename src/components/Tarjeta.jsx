function Tarjeta({ titulo, cantidad }) {

    return (
        <div className="tarjeta">

            <h3>{titulo}</h3>

            <p>{cantidad}</p>

        </div>
    );
}

export default Tarjeta;