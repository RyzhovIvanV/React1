import { TextField } from "@mui/material";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function CustomInput({
  label,
  value,
  onChange,
}: Props) {
  return (
    <TextField
      label={label}
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      fullWidth
    />
  );
}

export default CustomInput;