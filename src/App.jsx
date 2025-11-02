import { use, useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { v4 as uuidv4 } from 'uuid';
import { RiDeleteBin2Line } from "react-icons/ri";


// import './App.css'

function App() {

  const [toDo, settoDo] = useState("")
  const [toDos, settoDos] = useState([])
  const [showFinshed, setshowfinshed] = useState(false)

  useEffect(() => {
    let todoString = localStorage.getItem("toDos")
    if (todoString) {
      let toDos = JSON.parse(localStorage.getItem("toDos"))
      settoDos(toDos);
    }

  }, [])

  useEffect(() => {
    if (toDos.length > 0) {
      localStorage.setItem("toDos", JSON.stringify(toDos));
    }
  }, [toDos]);


  const handleAdd = () => {
    settoDos([...toDos, { id: uuidv4(), toDo, isCompleted: false }])
    settoDo("")
    console.log(toDos)
    saveToLS();
  }

  const saveToLS = () => {
    localStorage.setItem("toDos", JSON.stringify(toDos));
  }

  const handleEdit = (e, id) => {
    let t = toDos.filter(i => i.id === id);
    settoDo(t[0].toDo)

    //deleting
    let newtoDos = toDos.filter(item => {
      return item.id != id;
    });
    settoDos(newtoDos);

    saveToLS();
  }

  const handleDelete = (e, id) => {
    let newtoDos = toDos.filter(item => {
      return item.id != id;
    });
    settoDos(newtoDos);
    saveToLS();
  }
  const handleChange = (e) => {
    // console.log(e)
    settoDo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let ntoDos = [...toDos]
    let tar = ntoDos.findIndex(item => item.id === id)
    ntoDos[tar].isCompleted = !ntoDos[tar].isCompleted
    settoDos(ntoDos)
    saveToLS();
  }

  const toggleFinished=(e) => {
    setshowfinshed(!showFinshed);

  }
  

  return (
    <>
      <Navbar />

<div className="flex justify-center items-center min-h-screen bg-violet-200 ">
  <div className="rounded-xl p-8 bg-violet-100 shadow-xl w-full max-w-2xl">
    {/* your todo app content here */}
 <div className="addToDo ">
          <h1 className='font-bold italic underline text-2xl relative left-30 py-2' >All your ToDos in One Place</h1>
          <h2 className='text-xl font-bold py-3'>Add a ToDo</h2>
          <div className='flex flex-col'>
        <input className=" bg-white hover:border border-purple-1200 transition-all px-4  focus:outline-none focus:ring-2 focus:ring-purple-500px-4 py-2 rounded-xl p-1 mx-2 " onChange={handleChange} value={toDo} type="text"  />
          <button  onClick={handleAdd} disabled={toDo.length<3} className=' relative  text-2xl font-medium bg-violet-700 hover:bg-violet-900  text-white py-3 px-3 m-2 rounded-xl transition-all  '>Add</button>
        </div>
          </div>
          
        <div className=' flex gap-2 '>
          <input className='w-5 ' type="checkbox" checked={showFinshed} onChange={toggleFinished} /> 
          <h1 className='font-bold transition-all py-4 text-2xl'>Show Finished</h1>
        </div>
          
        <h2 className='text-lg font-bold'>Your todos</h2>

        <div className="toDos">
          {toDos.length === 0 && <div className='text-lg font-black my-5'> No ToDos to display </div>}
          {toDos.map(item => {
            return ( (showFinshed || !item.isCompleted)  &&<div
                key={item.toDo}
                 className="toDo flex items-center justify-between my-3 w-full max-w-lg mx-auto"
              >
                <div className='flex gap-5'>
                  <input className='w-4' onChange={handleCheckbox} name={item.id} type="checkbox" checked={item.isCompleted} />
                 <div className={item.isCompleted ? "line-through text-lg" : "text-lg px-10"}>{item.toDo}</div>

                </div>


                <div className="buttons flex h-full gap-2">
                  <button
                    onClick={(e) => { handleEdit(e, item.id) }}
                    className="text-xl font-medium bg-violet-700 hover:bg-violet-900   text-white py-2 px-3 m-1 rounded-xl transition-all "
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={(e) => { handleDelete(e, item.id) }}
                    className="text-xl font-medium bg-violet-700 hover:bg-violet-900 text-white py-2 px-3 m-1 rounded-xl transition-all"
                  >
                    <RiDeleteBin2Line />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
  </div>
</div>




       


    </>
  )
}

export default App
