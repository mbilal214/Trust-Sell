"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";

// Define User interface
interface User {
  firstName: string;
  email: string;
  password: string;
  profilePicture?: string;
}

const LoginForm = () => {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  // State for inline dialog modal
  const [showDialog, setShowDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogAction, setDialogAction] = useState<() => void>(() => {});

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // Retrieve users from localStorage and typecast
    const storedUsers = localStorage.getItem("users");
    const users: User[] = storedUsers ? (JSON.parse(storedUsers) as User[]) : [];

    // Validate credentials
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      // Set auth token
      localStorage.setItem("authToken", "dummy-token"); // Replace with real token in production

      // Save current user
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          firstName: foundUser.firstName || "User",
          profilePicture: foundUser.profilePicture || "/webpicture/default-profile.png",
        })
      );

      // Show success dialog
      setDialogTitle("Login Successful");
      setDialogMessage(`Welcome back, ${foundUser.firstName || "User"}!`);
      setDialogAction(() => () => {
        setShowDialog(false);
        router.push("/dashboard");
      });
      setShowDialog(true);
    } else {
      // Show error dialog
      setDialogTitle("Login Failed");
      setDialogMessage("Invalid credentials. Please check your email and password.");
      setDialogAction(() => () => setShowDialog(false));
      setShowDialog(true);
    }
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-white">
      <div className="w-full max-w-md p-6">
        {/* Dialog */}
        {showDialog && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
              <h2 className="text-xl font-bold mb-4">{dialogTitle}</h2>
              <p className="text-gray-700">{dialogMessage}</p>
              <div className="mt-4 text-right">
                <button
                  onClick={dialogAction}
                  className="px-4 py-2 bg-black text-white rounded hover:bg-blue-700 transition-colors"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        )}

        <h2 className="mb-2 text-center text-2xl font-semibold text-black">
          Sign in to your account
        </h2>
        <p className="mb-6 text-center text-sm text-gray-600">
          New to Trust Sell?{" "}
          <span
            onClick={() => router.push("/signup")}
            className="ml-1 font-medium text-black hover:underline cursor-pointer"
          >
            Create account
          </span>
        </p>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Email or username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded-full border border-black bg-white px-4 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-4 w-full rounded-full border border-black bg-white px-4 py-2 text-sm text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            type="submit"
            className="mb-4 w-full rounded-full bg-black py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            Continue
          </button>
        </form>

        <div className="mb-4 text-center text-xs text-gray-500">or</div>
        <div className="space-y-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-black bg-white px-4 py-2 text-sm font-medium text-black hover:bg-gray-100 transition"
          >
            <FcGoogle className="h-4 w-4" />
            Continue with Google
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-gray-500">Stay signed in</p>
      </div>
    </div>
  );
};

export default LoginForm;
