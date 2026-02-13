import React, { useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import { socket } from "../socket";

function Room() {

  const { roomId } = useParams();
  const location = useLocation();
  const email = location.state?.email;

  const localVideoRef = useRef();
  const remoteVideoRef = useRef();

  const peerConnection = useRef(null);
  const localStream = useRef(null);
  const remoteSocketId = useRef(null);

  useEffect(() => {

    socket.emit("join-room", { roomId, email });

    const init = async () => {

      localStream.current = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      localVideoRef.current.srcObject = localStream.current;

      peerConnection.current = new RTCPeerConnection({
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" }
        ]
      });

      // Add Tracks
      localStream.current.getTracks().forEach(track => {
        peerConnection.current.addTrack(track, localStream.current);
      });

      // Receive Remote Stream
      peerConnection.current.ontrack = (event) => {
        remoteVideoRef.current.srcObject = event.streams[0];
      };

      // Send ICE
      peerConnection.current.onicecandidate = (event) => {
        if (event.candidate && remoteSocketId.current) {
          socket.emit("ice-candidate", {
            target: remoteSocketId.current,
            candidate: event.candidate
          });
        }
      };

    };

    init();

    // Existing users → Send Offer
    socket.on("all-users", async (users) => {

      for (let user of users) {

        remoteSocketId.current = user.socketId;

        const offer = await peerConnection.current.createOffer();
        await peerConnection.current.setLocalDescription(offer);

        socket.emit("offer", {
          target: user.socketId,
          sdp: offer
        });

      }

    });

    // Receive Offer → Send Answer
    socket.on("offer", async ({ from, sdp }) => {

      remoteSocketId.current = from;

      await peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(sdp)
      );

      const answer = await peerConnection.current.createAnswer();
      await peerConnection.current.setLocalDescription(answer);

      socket.emit("answer", {
        target: from,
        sdp: answer
      });

    });

    // Receive Answer
    socket.on("answer", async ({ from, sdp }) => {

      await peerConnection.current.setRemoteDescription(
        new RTCSessionDescription(sdp)
      );

    });

    // Receive ICE
    socket.on("ice-candidate", async ({ from, candidate }) => {

      await peerConnection.current.addIceCandidate(
        new RTCIceCandidate(candidate)
      );

    });

    return () => {
      socket.off("all-users");
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
    };

  }, [roomId, email]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black text-white gap-4">

      <h1>
        Welcome {email} to {roomId}
      </h1>

      {/* Local Video */}
      <video
        ref={localVideoRef}
        autoPlay
        playsInline
        muted
        className="w-[300px] rounded-xl border-2 border-orange-500"
      />

      {/* Remote Video */}
      <video
        ref={remoteVideoRef}
        autoPlay
        playsInline
        className="w-[300px] rounded-xl border-2 border-green-500"
      />

    </div>
  );
}

export default Room;
