import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: "80vh",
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
          Task Manager
        </Typography>

        <Typography
          variant="h5"
          sx={{
            maxWidth: 700,
          }}
        >
          Удобное приложение для управления
          задачами, планирования дел и
          повышения личной продуктивности
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            component={Link}
            to="/register"
          >
            Начать работу
          </Button>

          <Button
            variant="outlined"
            component={Link}
            to="/login"
          >
            Войти
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default LandingPage;