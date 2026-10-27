<<<<<<< HEAD
=======

>>>>>>> 40ffdb2 (delete functionality added)
import React, { useState } from 'react'
import Card from './Card'

const Content = () => {
<<<<<<< HEAD

=======
>>>>>>> 40ffdb2 (delete functionality added)
    const [taskname, settaskname] = useState("")
    const [description, setdescription] = useState("")
    const [tasks, setTasks] = useState([])

    const handlesubmit = (e) => {
        e.preventDefault()

<<<<<<< HEAD
        if (!taskname || !description) return
=======
        if (!taskname.trim() || !description.trim()) return
>>>>>>> 40ffdb2 (delete functionality added)

        setTasks([...tasks, { taskname, description }])

        settaskname("")
        setdescription("")
    }

<<<<<<< HEAD
    return (
        <div className="min-h-screen w-screen text-white bg-gradient-to-br from-[#0f172a] to-[#020617]">

  {/* FORM */}
  <form onSubmit={handlesubmit} className="m-5 text-center">
    <div className="flex flex-col items-center">
      <h1 className="mb-5 font-normal text-5xl">
        Enter Task Details :
      </h1>

      <div className="flex flex-col items-center px-20 w-full max-w-3xl">
        <input
          className="border-2 border-white w-full mb-4 px-5 py-2"
          type="text"
          placeholder="Enter your Task Heading"
          value={taskname}
          onChange={(e) => settaskname(e.target.value)}
        />

        <textarea
          className="border-2 border-white w-full px-5 py-2"
          placeholder="Enter your Task Description"
          value={description}
          onChange={(e) => setdescription(e.target.value)}
        />

        <button
          className="bg-blue-800 py-4 w-full mt-2 active:scale-95 hover:bg-blue-950 hover:scale-105"
        >
          Add Task
        </button>
      </div>
    </div>
  </form>

  {/* CARDS */}
  <div className="flex gap-5 flex-wrap justify-center px-10 pb-20">
    {tasks.map((task, index) => (
      <Card
        key={index}
        num = {index+1}
        title={task.taskname}
        description={task.description}
      />
    ))}
  </div>

</div>

    )
}

export default Content
=======
    // DELETE TASK
    const handleDelete = (indexToDelete) => {
        setTasks((prevTasks) =>
            prevTasks.filter((_, index) => index !== indexToDelete)
        )
    }

    return (
        <div className="min-h-screen w-screen text-white bg-gradient-to-br from-[#0f172a] to-[#020617]">

            {/* FORM */}
            <form onSubmit={handlesubmit} className="m-5 text-center">
                <div className="flex flex-col items-center">
                    <h1 className="mb-5 font-normal text-5xl">
                        Enter Task Details :
                    </h1>

                    <div className="flex flex-col items-center px-20 w-full max-w-3xl">
                        <input
                            className="border-2 border-white w-full mb-4 px-5 py-2"
                            type="text"
                            placeholder="Enter your Task Heading"
                            value={taskname}
                            onChange={(e) => settaskname(e.target.value)}
                        />

                        <textarea
                            className="border-2 border-white w-full px-5 py-2"
                            placeholder="Enter your Task Description"
                            value={description}
                            onChange={(e) => setdescription(e.target.value)}
                        />

                        <button
                            type="submit"
                            className="bg-blue-800 py-4 w-full mt-2 active:scale-95 hover:bg-blue-950 hover:scale-105"
                        >
                            Add Task
                        </button>
                    </div>
                </div>
            </form>

            {/* CARDS */}
            <div className="flex gap-5 flex-wrap justify-center px-10 pb-20">
                {tasks.map((task, index) => (
                    <Card
                        key={index}
                        num={index + 1}
                        title={task.taskname}
                        description={task.description}
                        onDelete={() => handleDelete(index)}
                    />
                ))}
            </div>

        </div>
    )
}

export default Content
>>>>>>> 40ffdb2 (delete functionality added)
