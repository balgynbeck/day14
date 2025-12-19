import { useState } from "react";

function BoardForm({ onAddBoard }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (title === "" || description === "") return;

    const newBoard = {
      id: Date.now(),
      title: title,
      description: description,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onAddBoard(newBoard);

    setTitle("");
    setDescription("");
  };

  return (
    <div>
      <h3>Add new board</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />

      <button onClick={handleAdd}>Add board</button>
    </div>
  );
}

export default BoardForm;
