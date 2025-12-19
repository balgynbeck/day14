import BoardItem from "./BoardItem.jsx";

function BoardList({ boards, onDeleteBoard }) {
  return (
    <div>
      <h3>Boards list</h3>

      <ul>
        {boards.map((board) => (
          <BoardItem
            key={board.id}
            board={board}
            onDeleteBoard={onDeleteBoard}
          />
        ))}
      </ul>
    </div>
  );
}

export default BoardList;
