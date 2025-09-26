import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography
} from "@mui/material";

interface ConfirmDeleteProps {
  open: boolean;
  taskName: string;
  onClose: () => void;
  onConfirm: () => void;
}

function ConfirmDelete({ open, taskName, onClose, onConfirm }: ConfirmDeleteProps) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Xác nhận</DialogTitle>
      <DialogContent>
        <Typography>
          Bạn có chắc chắn muốn xóa công việc <b>{taskName}</b> không?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined">Hủy</Button>
        <Button onClick={onConfirm} color="error" variant="contained">
          Xóa
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDelete;
