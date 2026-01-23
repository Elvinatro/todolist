import './App.css'
import {TodoList} from "./TodoList.tsx";

export type TaskType = {
    id: number
    title: string
    isDone: boolean
}

function App() {
    const tasks = [
        {id: 1, title: "HTML&CSS", isDone: true},
        {id: 2, title: "JavaScript", isDone: false},
        {id: 3, title: "React", isDone: false},
    ]
    return (
        <>
            <TodoList title={"Todo List"} tasks={tasks}/>
        </>
    )
}

export default App