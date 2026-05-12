import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

import { useAppSelector } from "../hooks/reduxHooks";

function CompletedTasksPage() {
  const tasks = useAppSelector(
    (state) => state.tasks.items
  );

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  return (
    <Container maxWidth="md">
      <Box sx={{ marginTop: 4 }}>
        <Typography
          variant="h4"
          gutterBottom
        >
          Завершенные задачи
        </Typography>

        {completedTasks.length === 0 ? (
          <Typography>
            Завершенных задач пока нет
          </Typography>
        ) : (
          completedTasks.map((task) => (
            <Card
              key={task.id}
              sx={{ marginBottom: 2 }}
            >
              <CardContent>
                <Typography variant="h6">
                  {task.title}
                </Typography>

                <Typography>
                  {task.description}
                </Typography>
              </CardContent>
            </Card>
          ))
        )}
      </Box>
    </Container>
  );
}

export default CompletedTasksPage;