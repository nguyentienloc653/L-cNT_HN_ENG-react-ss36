import {
  TextField,
  Select,
  MenuItem,
  Button,
  IconButton,
  InputLabel,
  FormControl,
  Card,
  CardContent,
  Checkbox,
  Typography,
  Chip,
  CircularProgress
} from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../custom/hook";
import type { RootState } from "../store";
import { useEffect, useState } from "react";
import { addTask, deleteTask, fetchData, updateTask } from "../slices/taskSlice";
import ConfirmDelete from "./ComfirmDelete";

function TaskManager() {
  const { tasks, status, error} = useAppSelector((state: RootState) => state.task);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<"MEDIUM" | "HIGH" | "LOW">("MEDIUM");
  const [err, setErr] = useState("");
  const [openConfirm, setOpenConfirm] = useState(false);
  const [selectedTask, setSelectedTask] = useState<{ id: number; taskName: string} | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);

  useEffect (() => {
    dispatch(fetchData()).finally(() => {
      setTimeout(() => setLoading(false), 1000);
    })
  }, [dispatch])

  // const handleAdd = () => {
  //   if (!taskName.trim()) {
  //     setErr("Tên công việc không được để trống");
  //     return;
  //   }else if (tasks.find(t => t.taskName.toLowerCase().trim() === taskName.toLowerCase().trim())) {
  //     setErr("Tên công việc không được trùng");
  //     return;
  //   };
  //   dispatch(addTask({
  //     taskName,
  //     completed: false,
  //     priority,
  //   }))
  //   setPriority("MEDIUM");
  //   setTaskName("");
  // }

  const handleDelete = (id: number, name: string) => {
    setSelectedTask({id, taskName: name});
    setOpenConfirm(true);
  }

  const handleConfirmDelete = () => {
    if (selectedTask) {
      dispatch(deleteTask(selectedTask.id));
    }
    setSelectedTask(null);
    setOpenConfirm(false);
  }

  const handleEdit = (task: any) => {
    setTaskName(task.taskName);
    setPriority(task.priority);
    setEditId(task.id);
    setIsEditing(true);
  }

  const handleSubmit = () => {
    if (!taskName.trim()) {
      setErr("Tên công việc không được để trống");
      return;
    }else if (tasks.some(t => t.taskName.toLowerCase().trim() === taskName.toLowerCase().trim())) {
      setErr("Tên công việc không được trùng");
    }
    if (isEditing && editId !== null) {
      dispatch(updateTask(
        {
          id: editId,
          taskName,
          priority
        }));
        console.log(tasks);
        
        setEditId(null);
        setIsEditing(false);
    }else {
      dispatch(addTask({
        taskName,
        completed: false,
        priority
      }))
      setTaskName("");
      setPriority("MEDIUM");
    }
  }
  
  return (
    <form className="max-w-2xl mx-auto p-6">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-center mb-5">Task Manager</h1>
      </div>

      {/* Add Task Form */}
      <div className="flex gap-3 mb-6">
        <TextField
          variant="outlined"
          size="small"
          className="flex-1 bg-white"
          value={taskName}
          onChange={(e) => {
            setTaskName(e.target.value);
            setErr("");
        }}
        error={!!err}
        label = {err || "Tên công việc"}
        />
        <FormControl size="small" className="w-32 bg-white">
          <InputLabel>Ưu tiên</InputLabel>
          <Select value={priority} onChange={(e) => setPriority(e.target.value as "MEDIUM" | "HIGH" | "LOW")}>
            <MenuItem value="HIGH">Cao</MenuItem>
            <MenuItem value="MEDIUM">Trung bình</MenuItem>
            <MenuItem value="LOW">Thấp</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          {isEditing ? "Cập nhật": "Thêm"}
        </Button>
      </div>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        <FormControl size="small" className="w-32 bg-white">
          <InputLabel>Trạng thái</InputLabel>
          <Select defaultValue="all" label="Trạng thái">
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="completed">Hoàn thành</MenuItem>
            <MenuItem value="incomplete">Chưa xong</MenuItem>
          </Select>
        </FormControl>

        <FormControl size="small" className="w-32 bg-white">
          <InputLabel>Ưu tiên</InputLabel>
          <Select defaultValue="all" label="Ưu tiên">
            <MenuItem value="all">Tất cả</MenuItem>
            <MenuItem value="HIGH">Cao</MenuItem>
            <MenuItem value="MEDIUM">Trung bình</MenuItem>
            <MenuItem value="LOW">Thấp</MenuItem>
          </Select>
        </FormControl>

        <TextField
          size="small"
          placeholder="Tìm kiếm"
          className="flex-1 bg-white"
        />
      </div>

      {/* Task List */}
      {status === "pending" || loading && (
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <CircularProgress size={60} />
        </div>
      )}

      {status === "rejeacted" && (
        <p className="text-red-500">Lỗi: {error?.message}</p>
      )}
      {status === "fullfiled" && (
        tasks.map ((t) => (
          <Card key={t.id} className="mb-3 shadow-md">
          <CardContent className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox checked={t.completed} />
              <Typography
                className={t.completed ? "line-through text-gray-500" : ""}
              >
                {t.taskName}
              </Typography>
              <Chip
                label={t.priority}
                color={
                  t.priority === "HIGH"
                    ? "error"
                    : t.priority === "MEDIUM"
                    ? "warning"
                    : "success"
                }
                size="small"
              />
            </div>
            <div>
              <IconButton onClick={() => handleDelete(t.id, t.taskName)} color="error">
                <Delete />
              </IconButton>
              <IconButton color="primary" onClick={() => handleEdit(t)}>
                <Edit />
              </IconButton>
            </div>
          </CardContent>
        </Card>
      )))}

      <ConfirmDelete
        open = {openConfirm}
        taskName={selectedTask ?.taskName || ""}
        onClose={() => setOpenConfirm(false)}
        onConfirm={handleConfirmDelete}
       />
      
    </form>
  );
}

export default TaskManager;
