import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { updateTask, getTasks, deleteTask } from '../../store/actions/taskActions';
import './Modals.scss';

const EditTaskModal = ({ show, onHide, task }) => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'todo',
    });
    const [validated, setValidated] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'todo',
            });
        }
    }, [task]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;

        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }

        setLoading(true);

        dispatch(updateTask(task.id, formData));

        setTimeout(() => {
            dispatch(getTasks());
            toast.success('Task updated successfully!');
            setLoading(false);
            setValidated(false);
            onHide();
        }, 500);
    };

    const handleDelete = () => {
        dispatch(deleteTask(task.id));

        setTimeout(() => {
            dispatch(getTasks());
            toast.success('Task deleted successfully!');
            onHide();
        }, 300);
    };

    const handleClose = () => {
        setValidated(false);
        onHide();
    };

    return (
        <Modal show={show} onHide={handleClose} centered className="create-modal">
            <Modal.Header closeButton>
                <Modal.Title>Edit Task</Modal.Title>
            </Modal.Header>
            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Task Title *</Form.Label>
                        <Form.Control
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            Please provide a task title.
                        </Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description (optional)"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Status *</Form.Label>
                        <Form.Select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="done">Completed</option>
                        </Form.Select>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-between">
                    <Button variant="danger" onClick={handleDelete} disabled={loading}>
                        <i className="bi bi-trash me-2"></i>
                        Delete
                    </Button>
                    <div>
                        <Button variant="secondary" onClick={handleClose} disabled={loading} className="me-2">
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Changes'}
                        </Button>
                    </div>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default EditTaskModal;
