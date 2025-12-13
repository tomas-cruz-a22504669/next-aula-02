"use client";

import { useState } from "react";

export default function InputPage() {
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState("React");

  const [tarefas, setTarefas] = useState<
    { id: number; texto: string; editMode: boolean }[]
  >([]);

  const [novaTarefa, setNovaTarefa] = useState("");

  const categorias = ["React", "Next.js", "JavaScript", "TypeScript", "CSS"];

  const adicionarTarefa = () => {
    if (novaTarefa.trim() === "") return;

    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), texto: novaTarefa, editMode: false },
    ]);

    setNovaTarefa("");
  };

  const apagarTarefa = (id: number) => {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  };

  const ativarEdicao = (id: number) => {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, editMode: true } : t
      )
    );
  };

  const editarTarefa = (id: number, novoTexto: string) => {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, texto: novoTexto } : t
      )
    );
  };

  const guardarEdicao = (id: number) => {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, editMode: false } : t
      )
    );
  };

  return (
    <div className="p-6 max-w-xl mx-auto flex flex-col gap-6 text-gray-700">
      
      {/*Input de texto */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Input de Texto</h2>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Escreve algo..."
        />
        <p className="mt-2 text-gray-700">Digitado: {texto}</p>
      </div>

      {/*Seletor de categoria */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Selecionar tecnologia</h2>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          className="w-full p-2 border rounded"
        >
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <p className="mt-2 text-gray-700">
          Categoria selecionada: <span className="font-bold">{categoria}</span>
        </p>
      </div>

      {/*Lista de tarefas */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Lista de Tarefas</h2>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            className="flex-1 p-2 border rounded"
            placeholder="Nova tarefa..."
          />
          <button
            onClick={adicionarTarefa}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Adicionar
          </button>
        </div>

        <ul className="flex flex-col gap-3">
          {tarefas.map((tarefa) => (
            <li
              key={tarefa.id}
              className="p-3 bg-gray-100 rounded flex items-center justify-between"
            >
              {tarefa.editMode ? (
                <input
                  type="text"
                  value={tarefa.texto}
                  onChange={(e) => editarTarefa(tarefa.id, e.target.value)}
                  className="flex-1 p-1 border rounded mr-3"
                />
              ) : (
                <span>{tarefa.texto}</span>
              )}

              <div className="flex gap-2">
                {tarefa.editMode ? (
                  <button
                    onClick={() => guardarEdicao(tarefa.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Guardar
                  </button>
                ) : (
                  <button
                    onClick={() => ativarEdicao(tarefa.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Editar
                  </button>
                )}

                <button
                  onClick={() => apagarTarefa(tarefa.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Apagar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
