import type {TaskType} from "./App.tsx";

type TodoListType = {
    tasks: Array<TaskType>
    title: string
}

export const TodoList = ({tasks, title}: TodoListType) => {
    return (
        <div>
            <h1>{title}</h1>

            <div>
                <input type="text"/>
                <button>+</button>
            </div>

            <ul>
                {tasks.map(m => {
                    return (
                        <li>
                            <input type="checkbox" checked={m.isDone}/>
                            <span>{m.title}</span>
                            <button>X</button>
                        </li>
                    )
                })}
            </ul>

            <button>All</button>
            <button>Active</button>
            <button>Completed</button>
        </div>
    )
};