import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 3,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
          }}
        >
          404
        </Typography>

        <Typography variant="h5">
          Страница не найдена
        </Typography>

        <Typography>
          Возможно, вы перешли по неверной ссылке
          или страница была удалена
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/")}
        >
          Вернуться на главную
        </Button>
      </Box>
    </Container>
  );
}

export default NotFoundPage;