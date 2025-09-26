import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface Todo {
    id: number,
    taskName: string,
    completed: boolean,
    priority: "MEDIUM" | "HIGH" | "LOW"
}

interface TodoState {
    tasks: Todo[];
    status: "idle" | "pending" | "fullfiled" | "rejeacted";
    error: any;
}

interface createTask {
    taskName: string;
    completed: boolean;
    priority: "MEDIUM" | "HIGH" | "LOW";
}

const initialState: TodoState = {
    tasks: [],
    status: "idle",
    error: null,
}

export const fetchData = createAsyncThunk (
    "task/fetchTask",
    async () => {
        try {
            const res = await axios.get("http://localhost:3000/tasks");
            return res.data;
        } catch (error) {
            console.log(error);
        }
    }
)

export const addTask = createAsyncThunk (
    "task/addTask",
    async (newTask: createTask) => {
        const res = await axios.post("http://localhost:3000/tasks", newTask);
        return res.data;
    }
)

export const deleteTask = createAsyncThunk (
    "task/deleteTask",
    async (id: number) => {
        await axios.delete(`http://localhost:3000/tasks/${id}`);
        return id;
    }
)

export const updateTask = createAsyncThunk (
    "task/updateTask",
    async ({id, taskName, priority}: {id: number; taskName: string; priority: "MEDIUM" | "HIGH" | "LOW"}) => {
        const res = await axios.put(`http://localhost:3000/tasks/${id}`, {
            taskName,
            completed: false,
            priority,
        });
        return res.data
    }
)

const todoSlice = createSlice ({
    name: "task",
    initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        builder
        .addCase(fetchData.pending, (state) => {
            state.status = "pending"
        })
        .addCase(fetchData.fulfilled, (state, action) => {
            state.status = "fullfiled";
            state.tasks = action.payload;
        })
        .addCase(fetchData.rejected, (state, action) => {
            state.status = "rejeacted";
            state.error = action.error;
        })
        .addCase(addTask.fulfilled, (state, action) => {
            state.tasks.push(action.payload);
        })
        .addCase(deleteTask.fulfilled, (state, action) => {
            state.tasks = state.tasks.filter((t) => t.id !== action.payload);
        })
        .addCase(updateTask.fulfilled, (state, action) => {
            const index = state.tasks.findIndex((t) => t.id === action.payload.id);
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        })
    }
})

export default todoSlice.reducer;