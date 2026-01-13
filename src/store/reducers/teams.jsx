import { createSlice } from "@reduxjs/toolkit";

const teamsSlice = createSlice({
    name: "teams",
    initialState: {
        list: [],
        currentTeam: null,
        loading: false,
        error: null,
    },
    reducers: {
        getTeamsRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        getTeamsSuccess: (state, action) => {
            state.loading = false;
            state.list = action.payload;
        },
        getTeamsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        createTeamRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        createTeamSuccess: (state, action) => {
            state.loading = false;
            state.list.push(action.payload);
        },
        createTeamFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        updateTeamRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        updateTeamSuccess: (state, action) => {
            state.loading = false;
            const index = state.list.findIndex(team => team.id === action.payload.id);
            if (index !== -1) {
                state.list[index] = action.payload;
            }
            if (state.currentTeam?.id === action.payload.id) {
                state.currentTeam = action.payload;
            }
        },
        updateTeamFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },

        deleteTeamRequest: (state) => {
            state.loading = true;
            state.error = null;
        },
        deleteTeamSuccess: (state, action) => {
            state.loading = false;
            state.list = state.list.filter(team => team.id !== action.payload);
            if (state.currentTeam?.id === action.payload) {
                state.currentTeam = null;
            }
        },
        deleteTeamFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },


        clearError: (state) => {
            state.error = null;
        },
    },
});

export const {
    getTeamsRequest,
    getTeamsSuccess,
    getTeamsFailure,
    createTeamRequest,
    createTeamSuccess,
    createTeamFailure,
    updateTeamRequest,
    updateTeamSuccess,
    updateTeamFailure,
    deleteTeamRequest,
    deleteTeamSuccess,
    deleteTeamFailure,
} = teamsSlice.actions;

export default teamsSlice.reducer;
