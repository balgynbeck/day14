function BoardItem({ board, onDeleteBoard }) {
  return (
    <li>
      <h4>{board.title}</h4>
      <p>{board.description}</p>
      <p>Created at: {board.createdAt}</p>
      <button onClick={() => onDeleteBoard(board.id)}>Delete</button>
    </li>
  );
}

export default BoardItem;
