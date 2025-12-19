import { useState } from "react";
import BoardForm from "./BoardForm";
import BoardList from "./BoardList";
import "./App.css";

function App() {
  const [boards, setBoards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Доска для заданий и конспектов по React",
      createdAt: "2025-03-15",
    },
    {
      id: 2,
      title: "Личная доска",
      description: "Заметки и идеи",
      createdAt: "2025-03-16",
    },
  ]);

  const addBoard = (board) => {
    setBoards((prevBoards) => [...prevBoards, board]);
  };

  const deleteBoard = (id) => {
    setBoards((prevBoards) => prevBoards.filter((board) => board.id !== id));
  };

  return (
    <div>
      <h1>Mock Boards</h1>
      <BoardForm onAddBoard={addBoard} />
      <BoardList boards={boards} onDeleteBoard={deleteBoard} />
    </div>
  );
}

export default App;
