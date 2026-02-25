// import Notes from "./components/Notes";
import { useState, useEffect } from "react";


// function App() {
// 	let [count, setCount]= useState(0);
// 	const handleClick = () => {
// 		setCount(count + 1);
// 		console.log("Count:",count);
// 	}
// 	return <>
// 		<div>count: {count}</div>
// 		<button onClick={handleClick}>click</button>
// 	</>

// }

// function App() {
// 	let [count, setCount] = useState(0);
// 	const clickButton = (type) => {
// 		if (type === "Inc") {
// 			setCount(prev => prev + 1);
// 		}
// 		else if (type === "Dec") {
// 			setCount(prev => prev - 1)
// 		}
// 		else {
// 			setCount(0)
// 		}
// 	}
// 	return <>
// 		<div>Count: {count}</div>
// 		<button onClick={() => {
// 			clickButton("Inc")
// 		}}>Increment</button>

// 		<button onClick={() => {
// 			clickButton("Dec")
// 		}}>Decrement</button>

// 		<button onClick={() => {
// 			clickButton()
// 		}}>RESET</button>
// 	</>
// }

// function App() {
// 	let [count, setCount] = useState(0);
// 	const clickButton = (val) => {
// 		setCount(prev => prev + val)
// 	}
// 	return <>
// 		<div> COUNT: {count} </div>
// 		<button onClick={() => {
// 			clickButton(1)
// 		}}>INC</button>
// 		<button onClick={() => {
// 			clickButton(-1)
// 		}}>DEC</button>
// 		<button onClick={() => setCount(0)}>RESET</button>
// 	</>
// }


// function App() {
//   const [task, setTask] = useState("");
//   const [todos, setTodos] = useState([]);

//   const addTodo = () => {
//     if (task.trim() === "") return;

//     setTodos(prev => [...prev, task]);
//     setTask(""); // clear input
//   };

//   const deleteTodo = (index) => {
//     setTodos(prev => prev.filter((_, i) => i !== index));
//   };

//   return (
//     <>
//       <h2>Simple Todo App</h2>

//       <input
//         type="text"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter task"
//       />

//       <button onClick={addTodo}>Add</button>

//       <ul>
//         {todos.map((todo, index) => (
//           <li key={index}>
//             {todo}
//             <button onClick={() => deleteTodo(index)}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// function App() {
//   let [task, setTask] = useState("");
//   let [todo, setTodo] = useState([]);

//   const addTask = () => {
//     if (task.trim() === "") return;

//     setTodo(prev => [...prev, task]);
//     setTask("");
//   }
//   useEffect(() => {
//     console.log("Todo Updated:", todo);
//   }, [todo]);

//   return <>
//     <input type="text" value={task}
//       onChange={(e) => setTask(e.target.value)}
//       placeholder="Enter Task"
//     />
//     <button onClick={addTask}> ADD </button>
//   </>
// }

// function App() {
//   useEffect(() => {
//   const timer = setInterval(() => {
//     console.log("Running...");
//   }, 1000);

//   return () => {
//     clearInterval(timer);
//     console.log("Cleaned up");
//   };
// }, []);

// }

const App = () => {

}

export default App;