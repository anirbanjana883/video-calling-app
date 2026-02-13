import { useState } from "react";
import { useNavigate } from "react-router-dom";

const JoinRoom = () => {

  const [email, setName] = useState("");
  const [roomId, setRoomId] = useState("");

  const navigate = useNavigate();

  const handleJoin = () => {
    if (!email || !roomId) {
      alert("Please enter all details");
      return;
    }

    navigate(`/room/${roomId}`, {
      state: { email }
    });
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-linear-to-br from-indigo-900 via-slate-900 to-black">

      <div className="bg-white/10 border border-white/20 p-10 rounded-3xl w-87.5 shadow-2xl backdrop-blur-xl isolate">

        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xl font-bold">
            {email ? email[0].toUpperCase() : "?"}
          </div>
        </div>

        <h1 className="text-2xl text-white font-bold mb-6 text-center">
          Join Meeting Room
        </h1>

        {/* Name Input */}
        <input
          type="email"
          placeholder="Enter Your Email"
          className="w-full p-3 mb-4 rounded-xl bg-black/20 border border-white/20 text-white placeholder-gray-300 outline-none focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500 transition"
          value={email}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Room ID Input */}
        <input
          type="text"
          placeholder="Enter Room ID"
          className="w-full p-3 mb-6 rounded-xl bg-black/20 border border-white/20 text-white placeholder-gray-300 outline-none focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500 transition"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        {/* Join Button */}
        <button
          onClick={handleJoin}
          className="w-full bg-indigo-500 hover:bg-indigo-600 text-white p-3 rounded-xl font-semibold transition duration-300 shadow-md"
        >
          Join Now
        </button>

      </div>

    </div>
  );
};

export default JoinRoom;
