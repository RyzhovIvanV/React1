import {
  Box,
  Container,
  Typography,
} from "@mui/material";
import { useAppSelector } from "../hooks/reduxHooks";

function ProfilePage() {
  const profile = useAppSelector(
    (state) => state.user.profile
  );

  if (!profile) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ marginTop: 8 }}>
          <Typography variant="h5">
            Данные профиля не загружены
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ marginTop: 8 }}>
        <Typography variant="h4" gutterBottom>
          Профиль
        </Typography>

        <Typography>
          ID: {profile.id}
        </Typography>

        <Typography>
          Имя: {profile.name}
        </Typography>

        <Typography>
          Email: {profile.email}
        </Typography>
      </Box>
    </Container>
  );
}

export default ProfilePage;