// import React from "react";
// import './inputdata.css';
// import { IoMdCloseCircle } from "react-icons/io";

// const InputData = ({ InputDiv, setInputDiv }) => {
//   const handleClose = () => {
//     setInputDiv("hidden");
//   };

//   return (
//     <>
//       <div className={`${InputDiv} fixed top-0 left-0 bg-gray-800 opacity-80 h-screen w-full`}></div>    <div className={`${InputDiv} fixed top-0 left-0 flex items-center justify-center h-screen w-full `}>
//         <div className="w-full max-w-md sm:max-w-lg lg:max-w-2xl bg-gray-900 p-4 rounded">
//           <div className="text-xl flex justify-between items-end mb-4">
//             <button onClick={handleClose} className="text-gray-300 hover:text-gray-100">
//               <IoMdCloseCircle />
//             </button>
//           </div>
//           <input
//             type="text"
//             placeholder="Title"
//             name="title"
//             className="px-3 py-2 rounded w-full mb-4 bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500"
//           />
//           <textarea
//             name="desc"
//             cols="30"
//             rows="10"
//             placeholder="Description"
//             className="px-3 py-2 rounded w-full bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
//           />
//           <button className="px-3 py-2 bg-blue-400 rounded text-black text-xl font-semibold hover:text-white transition ease-in-out duration-300">
//             Submit
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default InputData;
import React, { useEffect, useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";

const InputData = ({ InputDiv, setInputDiv }) => {
  const [members, setMembers] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [description, setDescription] = useState("");
  const [member, setMember] = useState("");

  // ================= FETCH USERS =================
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const project = JSON.parse(localStorage.getItem("project"));

        const res = await fetch("http://localhost:3001/api/v1/users");
        const data = await res.json();

        if (!data?.users) return;

        if (project && project[0]?.members?.length) {
          const filtered = data.users.filter((u) =>
            project[0].members.includes(u._id)
          );
          setMembers(filtered);
        } else {
          setMembers(data.users);
        }
      } catch (err) {
        console.error("User fetch error:", err);
      }
    };

    fetchUsers();
  }, []);

  // ================= CLOSE MODAL =================
  const handleClose = () => {
    setInputDiv("hidden");
  };

  // ================= SELECT MEMBER =================
  const handleMemberChange = (e) => {
    const index = e.target.value;

    if (index === "") {
      setMember("");
      return;
    }

    if (!members[index]) return;

    setMember(members[index]._id);
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const projectData = JSON.parse(localStorage.getItem("project"));
    const userData = JSON.parse(localStorage.getItem("user"));
    const token = localStorage.getItem("token");

    if (!projectData || !userData || !token) {
      alert("Login expired. Please login again.");
      return;
    }

    if (!newTask.trim() || !description.trim()) return;

    const payload = {
      title: newTask,
      desc: description,
      user: userData.id,
      project: projectData[0]._id,
      member: member || null,
    };

    try {
      const res = await fetch("http://localhost:3001/api/v2/create-task", {
        method: "POST",
        headers: {
         Authorization: `Bearer ${localStorage.getItem("token")}`,
         "Content-Type": "application/json"
},
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Task creation failed");

      setNewTask("");
      setDescription("");
      setMember("");
      handleClose();
      window.location.reload();
    } catch (err) {
      console.error("Create task error:", err);
      alert("Server error while creating task");
    }
  };

  // ================= UI =================
  return (
    <>
      <div
        className={`${InputDiv} fixed top-0 left-0 bg-black opacity-60 h-screen w-full`}
      ></div>

      <div
        className={`${InputDiv} fixed top-0 left-0 flex items-center justify-center h-screen w-full`}
      >
        <div className="w-full max-w-xl bg-gray-900 p-6 rounded-lg">
          <div className="flex justify-end mb-4">
            <button
              onClick={handleClose}
              className="text-gray-300 hover:text-white text-2xl"
            >
              <IoMdCloseCircle />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Task Title"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="w-full p-3 rounded"
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded"
            />

            <select
              value={member ? members.findIndex(m => m._id === member) : ""}
              onChange={handleMemberChange}
              className="w-full p-3 rounded"
            >
              <option value="">None</option>
              {members.map((m, i) => (
                <option key={m._id} value={i}>
                  {m.username}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded"
            >
              Create Task
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default InputData;
