function Tarea({ tarea }) {

    return (
        <article className="tarea">

            <small>Tarea #{tarea.id}</small>

            <h3>{tarea.title}</h3>

            <p className={
                tarea.completed
                    ? "completada"
                    : "pendiente"
            }>

                {tarea.completed
                    ? "Completada"
                    : "Pendiente"}

            </p>

        </article>
    );
}

export default Tarea;