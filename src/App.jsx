import { useState } from "react";
import TodoItem from "./todoitem";

export default function App() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTarea = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        { id: Date.now(), text: input.trim(), completed: false },
      ]);
      setInput('');
    }
  };

  const toggleComplete = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? { ...tarea, completed: !tarea.completed }
          : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, text: nuevoTexto } : tarea
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-extrabold text-center text-indigo-700 mb-6">
          Todo List App
        </h1>
        <div className="flex items-center gap-2 mb-6">
          <input
            value={input}
            className="border border-gray-300 p-3 rounded-lg w-full font-mono focus:outline-none focus:ring-2 focus:ring-indigo-400"
            type="text"
            placeholder="Escribe una nueva tarea..."
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold transition"
            onClick={agregarTarea}
          >
            Agregar
          </button>
        </div>

        {/* Lista de tareas */}
        <div className="space-y-3">
          {tareas.length === 0 ? (
            <p className="text-center text-gray-500 italic">
              No hay tareas aún
            </p>
          ) : (
            tareas.map((tarea) => (
              <TodoItem
                key={tarea.id}
                tarea={tarea}
                toggleComplete={toggleComplete}
                eliminarTarea={eliminarTarea}
                editarTarea={editarTarea}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
