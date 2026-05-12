import {
  Box,
  Container,
  Typography,
} from "@mui/material";

function SettingsPage() {
  return (
    <Container maxWidth="md">
      <Box sx={{ marginTop: 4 }}>
        <Typography
          variant="h4"
          gutterBottom
        >
          Настройки
        </Typography>

        <Typography>
          Здесь будут располагаться настройки
          пользователя и приложения
        </Typography>
      </Box>
    </Container>
  );
}

export default SettingsPage;