import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Card,
  CardContent,
} from "@mui/material";

import {
  getTasksRequest,
  createTaskRequest,
  deleteTaskRequest,
  completeTaskRequest,
} from "../api/tasksApi";

import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import {
  setTasks,
  addTask,
  deleteTask,
  updateTask,
} from "../store/tasksSlice";
import {
  startLoading,
  stopLoading,
  setError,
} from "../store/settingsSlice";

function TasksPage() {
  const dispatch = useAppDispatch();
  const tasks = useAppSelector((state) => state.tasks.items);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadTasks = useCallback(async () => {
    dispatch(startLoading());
    try {
      const response = await getTasksRequest();
      dispatch(setTasks(response));
    } catch (error) {
      dispatch(
        setError(
          error instanceof Error ? error.message : "Ошибка загрузки задач"
        )
      );
    } finally {
      dispatch(stopLoading());
    }
  }, [dispatch]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleCreateTask = async () => {
    if (!title.trim()) return;

    dispatch(startLoading());
    try {
      const newTask = await createTaskRequest({ title, description });
      dispatch(addTask(newTask));
      setTitle("");
      setDescription("");
    } catch (error) {
      dispatch(
        setError(
          error instanceof Error ? error.message : "Ошибка создания задачи"
        )
      );
    } finally {
      dispatch(stopLoading());
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTaskRequest(id);
      dispatch(deleteTask(id));
    } catch (error) {
      dispatch(
        setError(
          error instanceof Error ? error.message : "Ошибка удаления задачи"
        )
      );
    }
  };

  const handleCompleteTask = async (id: number) => {
    try {
      const updatedTask = await completeTaskRequest(id);
      dispatch(updateTask(updatedTask));
    } catch (error) {
      dispatch(
        setError(
          error instanceof Error
            ? error.message
            : "Ошибка завершения задачи"
        )
      );
    }
  };

  const activeTasks = tasks.filter((t) => !t.completed);

  return (
    <Container maxWidth="md">
      <Box sx={{ marginTop: 4 }}>
        <Typography variant="h4" gutterBottom>
          Мои задачи
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            marginBottom: 4,
          }}
        >
          <TextField
            label="Название задачи"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            fullWidth
          />

          <TextField
            label="Описание задачи"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
          />

          <Button
            variant="contained"
            onClick={handleCreateTask}
            disabled={!title.trim()}
          >
            Создать задачу
          </Button>
        </Box>

        {activeTasks.length === 0 ? (
          <Typography color="text.secondary">
            Активных задач нет. Создайте первую!
          </Typography>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {activeTasks.map((task) => (
              <Card key={task.id}>
                <CardContent>
                  <Typography variant="h6">{task.title}</Typography>

                  {task.description && (
                    <Typography sx={{ mb: 2 }} color="text.secondary">
                      {task.description}
                    </Typography>
                  )}

                  <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                      variant="outlined"
                      onClick={() => handleCompleteTask(task.id)}
                    >
                      Завершить
                    </Button>

                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      Удалить
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
}

export default TasksPage;
