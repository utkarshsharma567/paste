import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allPasts = useSelector((state) => state.paste.pastes);

  useEffect(() => {
  if (!pasteId) return; // No pasteId, skip

  const paste = allPasts.find((p) => p._id === pasteId);

  if (paste) {
    setTitle(paste.title);
    setValue(paste.content);
  }
}, [pasteId, allPasts]);//Jab allPasts update ho (Redux store me naye data aaya).

  function createpaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      //update
      dispatch(updateToPastes(paste));
    } else {
      //create
      dispatch(addToPastes(paste));
    }
    //aftercreation and updation
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="min-h-screen flex justify-center bg-[#020617] p-5">
      <div className="relative w-full max-w-xl p-5 rounded-xl shadow-lg border border-slate-800 flex flex-col gap-4">
        <div className="absolute top-4 right-4 flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-blue-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
        </div>

        <h2 className="text-xl font-semibold text-white">Create New Paste</h2>

        <input
          type="text"
          placeholder="Enter title here..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="
        w-full px-4 py-3 rounded-lg
        bg-[#020617] text-white
        placeholder-slate-500
        border border-slate-700
        focus:outline-none focus:ring-2 focus:ring-indigo-500
        transition
      "
        />

        <p className="text-slate-400 text-sm">
          Give your paste a meaningful title ✍️
        </p>

        <textarea
          value={value}
          placeholder="Enter your paste content here..."
          onChange={(e) => setValue(e.target.value)}
          rows={10}
          className="
        w-full px-4 py-3 rounded-lg
        bg-[#020617] text-white
        placeholder-slate-500
        border border-slate-700
        focus:outline-none focus:ring-2 focus:ring-indigo-500
        resize-none transition
      "
        />

        <button
          onClick={createpaste}
          className="w-full py-3 rounded-lg font-medium
        bg-indigo-600 hover:bg-indigo-700
        text-white transition"
        >
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>
    </div>
  );
};

export default Home;
