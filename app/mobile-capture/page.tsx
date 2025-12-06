"use client";

import { useEffect, useState } from "react";

function useSessionIdFromUrl() {
  const [sessionId, setSessionId] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setSessionId(params.get("sessionId") || "");
  }, []);

  return sessionId;
}

export default function MobileCapturePage() {
  const sessionId = useSessionIdFromUrl();
  const [imageData, setImageData] = useState("");
  const [uploaded, setUploaded] = useState(false);

  const captureImage = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      const video = document.createElement("video");
      video.srcObject = stream;
      await video.play();

      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 480;
      const context = canvas.getContext("2d");
      context?.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/png");
      setImageData(dataUrl);
      stream.getTracks().forEach((track) => track.stop());

      const res = await fetch("/api/identity-upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, image: dataUrl }),
      });

      const data = await res.json();
      if (data.status === "uploaded") {
        setUploaded(true);
      }
    } catch (error) {
      console.error("Error capturing image", error);
    }
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-xl font-bold mb-4">Capture Identity Document</h1>
      {!uploaded ? (
        <button
          onClick={captureImage}
          className="bg-black text-white px-6 py-2 rounded-full"
        >
          Capture & Upload
        </button>
      ) : (
        <p className="text-green-600 font-semibold">Uploaded successfully!</p>
      )}
      {imageData && (
        <img
          src={imageData}
          alt="Captured ID"
          className="mt-4 w-64 mx-auto"
        />
      )}
    </div>
  );
}