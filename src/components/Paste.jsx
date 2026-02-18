import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdModeEditOutline } from "react-icons/md";
import { GrView } from "react-icons/gr";
import { MdDeleteSweep } from "react-icons/md";
import { FaCopy } from "react-icons/fa";
import { CiShare2 } from "react-icons/ci";
import { removeFromPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";


const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  let navigate = useNavigate();
  console.log(pastes);
  const dispatch = useDispatch();
  const filterData = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleDelete = (pasteId) => {
    dispatch(removeFromPastes(pasteId));
  };
  const handleShare = (pasteId) => {
  // 1️⃣ Paste का link बनाओ
  const url = `${window.location.origin}/pastes/${pasteId}`;
  // window.location.origin → आपका website का base URL
  // जैसे: http://localhost:5173 या https://mywebsite.com

  // 2️⃣ Clipboard में copy करो
  navigator.clipboard.writeText(url);

  // 3️⃣ Success message दिखाओ
  toast.success("Link copied to clipboard!");
};


  return (
    <div className="min-h-screen flex justify-center bg-[#020617] p-6">
      <div className="w-full max-w-xl p-5 rounded-xl shadow-lg border border-slate-800 flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-white">Search Pastes</h2>

        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search here..."
          className="w-full px-4 py-3 rounded-lg bg-[#020617] text-white border border-slate-700"
        />

        {/* Paste List */}
        <div className="flex flex-col gap-3 max-h-[600px] overflow-y-auto">
          {filterData.length > 0 ? (
            filterData.map((paste) => (
              <div
                key={paste._id}
                className="relative p-3 rounded-lg border border-slate-700 bg-[#0a0f1e] text-white"
              >
                {/* Buttons per paste */}
                <div className="absolute top-2 right-2 flex gap-2">
                  <button className="text-xs cursor-pointer px-2 py-1 rounded-md border border-slate-700 bg-[#0a0f1e]  hover:bg-red-900 transition">
                    <Link to={`/?pasteId=${paste?._id}`}>
                     <MdModeEditOutline />
                     </Link>
                   
                  </button>
                  <Link to={`/pastes/${paste._id}`}
                    
                    className="text-xs cursor-pointer px-2 py-1 rounded-md border border-slate-700 bg-[#0a0f1e] transition hover:bg-red-900"
                  >
                    <GrView />
                  </Link>

                  <button onClick={() => handleDelete(paste._id)}
                   className="text-xs cursor-pointer px-2 py-1 rounded-md border border-slate-700  hover:bg-red-900 bg-[#0a0f1e] transition">
                    <MdDeleteSweep />
                  </button>
                  <button onClick={()=>{navigator.clipboard.writeText(paste?.content);toast.success("copid to clipboard");}}
                  
                   className="text-xs cursor-pointer px-2 py-1 rounded-md border hover:bg-red-900 border-slate-700 bg-[#0a0f1e] transition">
                    <FaCopy />
                  </button>
                  <button
                  onClick={()=>handleShare(paste._id)}
                  className="text-xs cursor-pointer px-2 py-1 rounded-md border  hover:bg-red-900 border-slate-700 bg-[#0a0f1e] transition">
                    <CiShare2 />
                  </button>
                </div>

                <h3 className="font-medium mb-1">{paste.title}</h3>
                <p className="text-slate-400 text-sm whitespace-pre-wrap">
                  {paste.content}
                </p>
                <div className="  absolute bottom-2 right-2 text-xs">
                  {paste.createdAt}
                </div>
              </div>
            ))
          ) : (
            <div className="text-slate-500">No pastes found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Paste;
