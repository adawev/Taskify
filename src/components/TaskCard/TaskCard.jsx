import React from 'react';
import { Card } from 'react-bootstrap';
import './TaskCard.scss';

const TaskCard = ({ task, onDragStart, onClick }) => {
    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <Card
            className="task-card"
            draggable
            onDragStart={(e) => onDragStart(e, task)}
            onClick={() => onClick(task)}
        >
            <Card.Body>
                <h4 className="task-title">{task.title}</h4>
                <div className="task-footer">
                    <div className="task-date">
                        <i className="bi bi-calendar"></i>
                        <span>{formatDate(task.created_at)}</span>
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};

export default TaskCard;
