"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";

// Define the user type at the top of the file
interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  profilePicture: string;
  identityDocument: string;
}

const QRCodeDynamic = dynamic(
  () =>
    import("qrcode.react").then(
      (mod) => mod.QRCodeCanvas || mod.QRCodeSVG
    ),
  { ssr: false, loading: () => <p className="text-center">Loading QR...</p> }
);

export default function SignupPage() {
  const router = useRouter();

  // Primary form and QR state
  const [origin, setOrigin] = useState("");
  const [identityDocument, setIdentityDocument] = useState("");
  const [showQRCodeModal, setShowQRCodeModal] = useState(false);
  const [sessionId, setSessionId] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [profilePic, setProfilePic] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // New state for inline dialog (for signup confirmation/errors)
  const [showDialog, setShowDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogAction, setDialogAction] = useState<() => void>(() => {});

  // New state for camera modal functionality
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // Ensure the video element gets the live stream when modal is shown
  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
    }
  }, [mediaStream, showCameraModal]);

  // Upload and preview profile picture
  const handleProfilePicUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePic(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  // Check for camera availability
  const isCameraAvailable = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices.some((device) => device.kind === "videoinput");
    } catch {
      return false;
    }
  };

  // Open camera modal to capture identity document manually
  const openCamera = async () => {
    try {
      if (!(await isCameraAvailable()))
        throw new Error("No camera available");

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      setMediaStream(stream);
      setShowCameraModal(true);
    } catch (err) {
      console.error("Camera error:", err);
      triggerQRCodeFlow();
    }
  };

  // Capture an image from the video stream
  const captureImage = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataURL = canvas.toDataURL("image/png");
      setIdentityDocument(dataURL);
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    setShowCameraModal(false);
  };

  // Close the camera modal without capturing an image
  const closeCameraModal = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
      setMediaStream(null);
    }
    setShowCameraModal(false);
  };

  // Trigger mobile verification via QR code
  const triggerQRCodeFlow = () => {
    const newSession = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    setSessionId(newSession);
    setShowQRCodeModal(true);
  };

  // Poll the API endpoint for a mobile-uploaded identity document
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (showQRCodeModal && sessionId && !identityDocument) {
      intervalId = setInterval(async () => {
        try {
          const res = await fetch(`/api/identity-upload?sessionId=${sessionId}`);
          const data = await res.json();
          if (data.image) {
            setIdentityDocument(data.image);
            setShowQRCodeModal(false);
            clearInterval(intervalId);
          }
        } catch (error) {
          console.error("Polling error:", error);
        }
      }, 3000);
    }
    return () => clearInterval(intervalId);
  }, [showQRCodeModal, sessionId, identityDocument]);

  // Handle signup form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate identity document
    if (!identityDocument) {
      setDialogTitle("Verification Required");
      setDialogMessage("Please verify your identity document.");
      setDialogAction(() => () => setShowDialog(false));
      setShowDialog(true);
      return;
    }

    // Validate password length
    if (password.length < 8) {
      setDialogTitle("Password Error");
      setDialogMessage("Password must be at least 8 characters.");
      setDialogAction(() => () => setShowDialog(false));
      setShowDialog(true);
      return;
    }

    // Retrieve stored users from localStorage
    const storedUsers = localStorage.getItem("users");
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

    // Check if user already exists
    const existingUser = users.find((user: User) => user.email === email);
    if (existingUser) {
      setDialogTitle("Signup Error");
      setDialogMessage("An account with this email already exists. Please log in instead.");
      setDialogAction(() => () => setShowDialog(false));
      setShowDialog(true);
      return;
    }

    // Create new user object; note that login expects the key "profilePicture"
    const newUser = {
      firstName,
      lastName,
      email,
      password,
      phone,
      profilePicture: profilePic,
      identityDocument,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Show confirmation dialog on success
    setDialogTitle("Signup Successful");
    setDialogMessage("Your account has been created successfully!");
    setDialogAction(() => () => {
      setShowDialog(false);
      router.push("/login");
    });
    setShowDialog(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-6 sm:py-8 lg:py-10">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-4">
        {/* Left Form Area */}
        <div className="flex flex-col justify-center">
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Create Account
            </h1>

            {/* Inline Dialog for Confirmation/Error */}
            {showDialog && (
              <div className="fixed inset-0 flex items-center justify-center z-50">
                <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
                  <h2 className="text-xl font-bold mb-4">{dialogTitle}</h2>
                  <p className="text-gray-700">{dialogMessage}</p>
                  <div className="mt-4 text-right">
                    <button
                      onClick={dialogAction}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      OK
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="mb-6 text-sm">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-blue-600 font-medium hover:underline"
              >
                Log In
              </Link>
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
                <input
                  type="text"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Email */}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password (min 8 characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 pr-10"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>

              {/* Phone Number */}
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />

              {/* Profile Picture Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Picture
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePicUpload}
                  className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  required
                />
                {profilePic && (
                  <img
                    src={profilePic}
                    alt="Profile preview"
                    className="mt-3 w-20 h-20 rounded-full border-2 border-gray-200"
                  />
                )}
              </div>

              {/* Identity Verification */}
              {identityDocument ? (
                <div className="p-4 border border-green-200 bg-green-50 rounded-lg">
                  <p className="text-sm font-medium text-green-700 mb-2">
                    ✓ Identity card saved. Verification pending.
                  </p>
                  <img
                    src={identityDocument}
                    alt="ID preview"
                    className="w-full rounded-lg border border-gray-200"
                  />
                  <button
                    type="button"
                    onClick={openCamera}
                    className="mt-2 w-full px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Retake Document
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={openCamera}
                    className="w-full px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
                  >
                    Verify Identity Document
                  </button>
                  <p className="text-center text-sm text-gray-500">
                    Prefer mobile?{" "}
                    <button
                      type="button"
                      onClick={triggerQRCodeFlow}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Scan QR Code
                    </button>
                  </p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition-colors"
              >
                Sign Up
              </button>

              {/* Social Login Section */}
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                      Or continue with
                    </span>
                  </div>
                </div>
                <div className="mt-6">
                  <button
                    type="button"
                    className="w-full flex items-center justify-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
                    </svg>
                    Google
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="hidden md:flex items-center justify-center">
          <img
            src="/webpicture/signup.png"
            alt="Signup Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* QR Code Modal for Mobile Verification */}
      {showQRCodeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-xl w-11/12 max-w-sm">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-center">
              Mobile Verification
            </h2>
            <div className="p-4 border border-gray-200 rounded-lg">
              {origin && sessionId && (
                <QRCodeDynamic
                  value={`${origin}/mobile-verify?session=${sessionId}`}
                  size={256}
                  level="H"
                />
              )}
            </div>
            <p className="mt-4 text-sm text-gray-600 text-center">
              Scan this QR code with your mobile device
              <br />
              to complete verification
            </p>
            <button
              onClick={() => setShowQRCodeModal(false)}
              className="mt-6 w-full py-2 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Camera Modal for Manual Capture (Without Dark Overlay on page content) */}
      {showCameraModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
            <h2 className="text-xl font-bold mb-4">Camera</h2>
            <video ref={videoRef} autoPlay className="w-full h-auto rounded" />
            <div className="mt-4 flex justify-end space-x-2">
              <button
                onClick={closeCameraModal}
                className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={captureImage}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Capture
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
