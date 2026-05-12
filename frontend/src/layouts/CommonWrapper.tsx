import { ReactNode } from "react";
import {
  Backdrop,
  Box,
  CircularProgress,
  Modal,
  Typography,
  Button,
} from "@mui/material";

import {
  useAppDispatch,
  useAppSelector,
} from "../hooks/reduxHooks";

import {
  clearError,
} from "../store/settingsSlice";

interface Props {
  children: ReactNode;
}

function CommonWrapper({ children }: Props) {
  const dispatch = useAppDispatch();

  const loading = useAppSelector(
    (state) => state.settings.loading
  );

  const error = useAppSelector(
    (state) => state.settings.error
  );

  const handleCloseError = () => {
    dispatch(clearError());
  };

  return (
    <>
      <Backdrop
        open={loading}
        sx={{
          zIndex: 9999,
        }}
      >
        <CircularProgress />
      </Backdrop>

      <Modal
        open={Boolean(error)}
        onClose={handleCloseError}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 420,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
          >
            Произошла ошибка
          </Typography>

          <Typography
            sx={{ marginBottom: 3 }}
          >
            {error}
          </Typography>

          <Button
            variant="contained"
            onClick={handleCloseError}
            fullWidth
          >
            Закрыть
          </Button>
        </Box>
      </Modal>

      {children}
    </>
  );
}

export default CommonWrapper;