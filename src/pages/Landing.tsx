import { useState } from "react";

export default function Landing() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  const handleLoginModalOpen = () => {
    setIsLoginModalOpen(true);
  };
  const handleLoginModalClose = () => {
    setIsLoginModalOpen(false);
  };

  const handleSignUpModalOpen = () => {
    setIsSignUpModalOpen(true);
  };
  const handleSignUpModalClose = () => {
    setIsSignUpModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col items-center w-full justify-center h-screen">
        <h1 className="text-4xl font-bold">sndtrackr</h1>
        <h2 className="mt-4 text-lg">prononuced "soundtracker"</h2>
        <p className="mt-2 text-lg">a social media for music lovers</p>
        <button className="mt-4 w-1/2 bg-accent text-black px-4 py-2 rounded cursor-pointer" onClick={handleSignUpModalOpen}>
          Get Started
        </button>
        <p className="mt-4 text-white">already have an account?</p>
        <button className="mt-2 w-1/2 text-accent cursor-pointer" onClick={handleLoginModalOpen}>
          Log In
        </button>
      </div>

      {/* sign up modal */}
      {isSignUpModalOpen && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
          <h2 className="text-xl text-accent">sign up</h2>
          <form className="w-2/3 p-4 flex flex-col items-center justify-center">
            <input type="text" placeholder="Username" className="mt-2 px-4 py-2 rounded-md" />
            <input type="email" placeholder="Email" className="mt-2 px-4 py-2 rounded-md" />
            <input type="password" placeholder="Password" className="mt-2 px-4 py-2 rounded-md" />
            <div className="flex w-full justify-between mt-4">
              <button type="submit" className="bg-accent px-4 py-2 text-black rounded-md">Sign Up</button>
              <button type="button" onClick={handleSignUpModalClose}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* login modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
          <h2 className="text-xl text-accent">log in</h2>
          <form className="w-2/3 p-4 flex flex-col items-center justify-center">
            <input type="text" placeholder="Username" className="mt-2 px-4 py-2 rounded-md" />
            <input type="password" placeholder="Password" className="mt-2 px-4 py-2 rounded-md" />
            <div className="flex w-full justify-between mt-4">
              <button type="submit" className="bg-accent px-4 py-2 text-black rounded-md">Log In</button>
              <button type="button" onClick={handleLoginModalClose}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
