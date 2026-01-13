import { apiCall } from "../api";
import {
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
} from "../reducers/teams";

export const getTeams = () => (dispatch) => {
    dispatch(getTeamsRequest());
    dispatch(
        apiCall({
            url: "teams/",
            method: "GET",
            onSuccess: (data) => {
                const teams = data.results || data;
                return getTeamsSuccess(teams);
            },
            onError: (error) => getTeamsFailure(error.message),
        })
    );
};

export const createTeam = (teamData) => (dispatch) => {
    dispatch(createTeamRequest());
    dispatch(
        apiCall({
            url: "teams/",
            method: "POST",
            data: {
                name: teamData.name,
                description: teamData.description || "",
            },
            onSuccess: (data) => {
                dispatch(createTeamSuccess(data));
                return data;
            },
            onError: (error) => createTeamFailure(error.message),
        })
    );
};

export const deleteTeam = (teamId) => (dispatch) => {
    dispatch(deleteTeamRequest());
    dispatch(
        apiCall({
            url: `teams/${teamId}/`,
            method: "DELETE",
            onSuccess: () => deleteTeamSuccess(teamId),
            onError: (error) => deleteTeamFailure(error.message),
        })
    );
};
