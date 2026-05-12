import { Button } from "@mui/material";
import { Task } from "../types/taskTypes";

type Props = {
  task: Task;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
};

function TaskItem({
  task,
  onDelete,
  onToggle,
}: Props) {
  return (
    <div>
      <span
        onClick={() => onToggle(task.id)}
        style={{
          cursor: "pointer",
          textDecoration: task.completed
            ? "line-through"
            : "none",
        }}
      >
        {task.title}
      </span>

      <Button
        color="error"
        onClick={() => onDelete(task.id)}
      >
        Удалить
      </Button>
    </div>
  );
}

export default TaskItem;