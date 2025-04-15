import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">sndtrackr</h1>
          <p className="text-lg mt-4">
            pronounced "soundtracker"
            <br />
            a social media for music lovers
          </p>
          <div className="flex gap-4 justify-center mt-4">
            <Link
              to="/register"
              className="w-1/2 bg-accent text-black px-4 py-2 rounded cursor-pointer"
            >
              get started
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-semibold mb-4">what is sndtrackr?</h2>
            <p className="text-lg">
              sndtrackr connects music lovers through reviews. log the albums you
              hear, rate them, write your thoughts, and share with friends. it's
              like letterboxd — but for albums.
            </p>
          </div>
          
          <div className="border border-accent rounded-md p-6">
            <h2 className="text-xl text-accent mb-4">features:</h2>
            <ul className="space-y-3">
              <li className="flex items-center">
                <span className="mr-2">🎵</span>
                friend activity feed with latest reviews
              </li>
              <li className="flex items-center">
                <span className="mr-2">📊</span>
                profile with listening stats and ratings
              </li>
              <li className="flex items-center">
                <span className="mr-2">🔍</span>
                search albums via spotify integration
              </li>
              <li className="flex items-center">
                <span className="mr-2">⭐</span>
                detailed rating system with reviews
              </li>
            </ul>
          </div>
        </div>
      </div>

      <footer className="mt-auto pt-10 text-sm text-gray-600 flex flex-col items-center justify-center">
        <div>
          beta 0.0.1 —{" "}
          <Link to="/" className="text-accent hover:underline">
            sndtrackr.vercel.app
          </Link>
        </div>
        <p className="text-accent">made with ❤ by <a className="hover: underline" href="https://github.com/caldeira04">caldeira</a></p>
      </footer>
    </div>
  );
}
