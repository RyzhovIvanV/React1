import { Button } from "@mui/material";
import React from "react";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
};

function CustomButton({
  children,
  onClick,
}: Props) {
  return (
    <Button
      variant="contained"
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

export default CustomButton;