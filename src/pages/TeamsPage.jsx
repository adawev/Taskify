import React, { useState, useEffect } from 'react';
import { Button, Card } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import CreateTeamModal from '../components/Modals/CreateTeamModal';
import { getTeams, deleteTeam } from '../store/actions/teamActions';
import './TeamsPage.scss';

const TeamsPage = () => {
    const dispatch = useDispatch();
    const { list: teams = [], loading } = useSelector(state => state.teams);
    const [showCreateModal, setShowCreateModal] = useState(false);

    useEffect(() => {
        dispatch(getTeams());
    }, [dispatch]);

    const handleDeleteTeam = (teamId, e) => {
        e.stopPropagation();

        dispatch(deleteTeam(teamId));

        setTimeout(() => {
            dispatch(getTeams());
            toast.success('Team deleted successfully', {
                description: 'The team has been removed from your workspace.',
                duration: 3000,
            });
        }, 300);
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="teams-page">
            <div className="teams-header">
                <h1 className="teams-title">My Teams</h1>
                <div className="teams-actions">
                    <Button
                        variant="primary"
                        className="create-team-btn"
                        onClick={() => setShowCreateModal(true)}
                    >
                        <i className="bi bi-plus-circle me-2"></i>
                        Create Team
                    </Button>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : (
                <>
                    <div className="teams-list">
                        {teams.map((team) => (
                            <Card key={team.id} className="team-card">
                                <Card.Body>
                                    <div className="team-card-header">
                                        <h3 className="team-name">{team.name}</h3>
                                        <button
                                            className="delete-btn"
                                            onClick={(e) => handleDeleteTeam(team.id, e)}
                                            aria-label="Delete team"
                                        >
                                            <i className="bi bi-trash3"></i>
                                        </button>
                                    </div>

                                    <p className="team-description">{team.description}</p>

                                    <div className="team-dates">
                                        <span className="date-item">
                                            <i className="bi bi-calendar-plus"></i> {formatDate(team.created_at)}
                                        </span>
                                    </div>
                                </Card.Body>
                            </Card>
                        ))}
                    </div>

                    {teams.length === 0 && (
                        <div className="no-teams">
                            <p>No teams found. Create your first team to get started!</p>
                        </div>
                    )}
                </>
            )}

            <CreateTeamModal
                show={showCreateModal}
                onHide={() => setShowCreateModal(false)}
            />
        </div>
    );
};

export default TeamsPage;
