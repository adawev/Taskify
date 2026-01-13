import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
    name: "tasks",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {
        getTasksRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        getTasksSuccess: (state, action) => {
            state.loading = false;
            state.list = action.payload;
        },
        getTasksFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        createTaskRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        createTaskSuccess: (state, action) => {
            state.loading = false;
            state.list.push(action.payload);
        },
        createTaskFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        updateTaskRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        updateTaskSuccess: (state, action) => {
            state.loading = false;
            const index = state.list.findIndex(task => task.id === action.payload.id);
            if (index !== -1) {
                state.list[index] = action.payload;
            }
        },
        updateTaskFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        deleteTaskRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        deleteTaskSuccess: (state, action) => {
            state.loading = false;
            state.list = state.list.filter(task => task.id !== action.payload);
        },
        deleteTaskFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getTasksRequest,
    getTasksSuccess,
    getTasksFailure,
    createTaskRequest,
    createTaskSuccess,
    createTaskFailure,
    updateTaskRequest,
    updateTaskSuccess,
    updateTaskFailure,
    deleteTaskRequest,
    deleteTaskSuccess,
    deleteTaskFailure,
} = tasksSlice.actions;

export default tasksSlice.reducer;
