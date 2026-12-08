function TaskForm(props) {
    function handleSubmit(event) {
        event.preventDefault();
        props.onAddTask();
    }

    return (
        <form className="create-task" onSubmit={handleSubmit}>
            <input
                onChange={props.onTaskNameChange}
                value={props.taskName}
                type="text"
                name="taskName"
                placeholder="Task Name"
                required
            />
            <input
                onChange={props.onAssigneeChange}
                value={props.assignee}
                type="text"
                name="assignee"
                placeholder="Assignee"
            />
            <textarea
                onChange={props.onNoteChange}
                value={props.note}
                name="note"
                placeholder="Note"
            ></textarea>
            <button type="submit">{props.submitLabel || 'Add'}</button>
            <button type="button" className="cancel-task" onClick={props.onCancel}>X</button>
        </form>
    )
}

export default TaskForm;