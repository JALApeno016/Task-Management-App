import { useState } from 'react';

function TaskCard(props) {
    const [isDeleted, setIsDeleted] = useState(false);

    function handleEdit() {
        if (props.onEdit) {
            props.onEdit();
        }
    }

    function handleDelete() {
        setIsDeleted(true);

        if (props.onDelete) {
            props.onDelete();
        }
    }

    if (isDeleted) {
        return null;
    }

    return (
        <div className="card">
            <h2>{props.taskName}</h2>
            <p>{props.assignee}</p>
            <p>{props.date}</p>
            {props.onEdit && (
                <button type="button" onClick={handleEdit}>Edit</button>
            )}
            {props.onMoveToInProgress && (
                <button type="button" onClick={props.onMoveToInProgress}>In Progress</button>
            )}
            {props.onMoveToCompleted && (
                <button type="button" onClick={props.onMoveToCompleted}>Completed</button>
            )}
            <button type="button" onClick={handleDelete}>Delete</button>
        </div>
    )
}

export default TaskCard;