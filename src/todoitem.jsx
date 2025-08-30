import { useState } from "react";

export default function TodoItem({ tarea, toggleComplete, eliminarTarea, editarTarea }) {
  const [modoEdicion, setModoEdicion] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarea.text);

  const guardarEdicion = () => {
    if (textoEditado.trim()) {
      editarTarea(tarea.id, textoEditado.trim());
      setModoEdicion(false);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-gray-900 shadow-md rounded-lg">
      <div className="flex-1">
        {modoEdicion ? (
          <input
            className="border border-purple-400 rounded p-1 w-full bg-gray-800 text-purple-200 focus:border-purple-600 focus:outline-none"
            value={textoEditado}
            onChange={(e) => setTextoEditado(e.target.value)}
          />
        ) : (
          <span
            className={
              tarea.completed
                ? "line-through text-gray-500"
                : "text-purple-200"
            }
          >
            {tarea.text}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <input
          className="form-checkbox h-5 w-5 text-purple-500"
          type="checkbox"
          checked={tarea.completed}
          onChange={() => toggleComplete(tarea.id)}
        />
        {modoEdicion ? (
          <button
            className="text-green-400 hover:text-green-300 text-sm font-semibold"
            onClick={guardarEdicion}
          >
            Guardar
          </button>
        ) : (
          <button
            className="text-yellow-400 hover:text-yellow-300 text-sm font-semibold"
            onClick={() => setModoEdicion(true)}
          >
            Editar
          </button>
        )}
        <button
          className="text-red-400 hover:text-red-300 text-sm font-semibold"
          onClick={() => eliminarTarea(tarea.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
