import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import { useTranslation } from "react-i18next";

export default function Register() {
  const { t } = useTranslation();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);
  const [signUpUsername, setSignUpUsername] = useState("");
  const [signUpActualName, setSignUpActualName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpProfileImage, setSignUpProfileImage] = useState<File | null>(null);
  const [signUpPassword, setSignUpPassword] = useState("");
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState("");


  const handleLoginModalOpen = () => {
    setIsLoginModalOpen(true);
    setError("");
  };
  const handleLoginModalClose = () => {
    setIsLoginModalOpen(false);
    setLoginUsername("");
    setLoginPassword("");
    setError("");
  };

  const handleSignUpModalOpen = () => {
    setIsSignUpModalOpen(true); setError("");
  };
  const handleSignUpModalClose = () => {
    setIsSignUpModalOpen(false);
    setSignUpUsername("");
    setSignUpActualName("");
    setSignUpEmail("");
    setSignUpProfileImage(null);
    setSignUpPassword("");
    setError("");
  };

  const handleSignUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!signUpUsername || !signUpActualName || !signUpEmail || !signUpPassword) {
      setError("Please fill in all fields.");
      setIsLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append('username', signUpUsername.trimEnd());
    formData.append('actualName', signUpActualName.trimEnd());
    formData.append('email', signUpEmail.trimEnd());
    formData.append('password', signUpPassword);
    if (signUpProfileImage) formData.append('profileImage', signUpProfileImage)

    try {
      const response = await fetch(`${API_BASE_URL}/account/register`, {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        const data = await response.json();
        setError(data.message);
        setIsLoading(false);
        return;
      }

      if (!signUpUsername || !signUpActualName || !signUpEmail || !signUpPassword) {
        setError("Please fill in all fields.");
        setIsLoading(false);
        return;
      }

      const { token, user } = await response.json();
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      handleSignUpModalClose();
      navigate('/feed');
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  }

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    const loginData = {
      username: loginUsername,
      password: loginPassword
    };

    if (!loginUsername || !loginPassword) {
      setError("Please fill in all fields.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/account/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginData)
      });

      if (!response.ok) {
        const data = await response.json();
        setError(data.message);
        setIsLoading(false);
        return;
      }

      const { token, user } = await response.json();
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      handleLoginModalClose();
      navigate('/feed');
    } catch (error) {
      console.error('Error:', error);
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="flex flex-col items-center w-full justify-center h-screen">
        <h1 className="text-4xl font-bold">sndtrackr</h1>
        <h2 className="mt-4 text-lg">{t('landing.pronunciation')}</h2>
        <p className="mt-2 text-lg">{t('landing.description')}</p>
        <button className="mt-4 w-1/2 bg-accent text-black px-4 py-2 rounded cursor-pointer lg:w-1/5 lg:hover:bg-accent-hover" onClick={handleSignUpModalOpen}>
          {t('landing.getStarted')}
        </button>
        <p className="mt-4 text-white">{t('login.prompt')}</p>
        <button className="mt-2 w-1/2 text-accent cursor-pointer" onClick={handleLoginModalOpen}>
          {t('login.title')}
        </button>
      </div>

      {/* sign up modal */}
      {isSignUpModalOpen && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
          <h2 className="text-xl text-accent">{t('register.title')}</h2>
          <form onSubmit={handleSignUpSubmit} className="w-2/3 p-4 flex flex-col items-center justify-center lg:w-1/3">
            <input required onChange={(e) => setSignUpUsername(e.target.value)} value={signUpUsername} type="text" placeholder={t('register.form.username')} className="mt-2 px-4 py-2 rounded-md border-b border-b-accent w-full" />
            <input required onChange={(e) => setSignUpActualName(e.target.value)} value={signUpActualName} type="text" placeholder={t('register.form.actualName')} className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full" />
            <input required onChange={(e) => setSignUpEmail(e.target.value)} value={signUpEmail} type="email" placeholder={t('register.form.email')} className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full" />
            <div className="relative w-full">
              <label htmlFor="profileImage" className="mt-2 text-gray-500 cursor-pointer px-4 py-2 rounded-md border-b border-b-accent flex self-start">
                {signUpProfileImage ? signUpProfileImage.name : t('register.form.profileImage')}
                <input id="profileImage" onChange={(e) => setSignUpProfileImage(e.target.files?.[0] || null)} type="file" accept="image/*" className="hidden" />
              </label>
            </div>
            <input required onChange={(e) => setSignUpPassword(e.target.value)} value={signUpPassword} type="password" placeholder={t('register.form.password')} className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full" />
            {error && <p className="text-red-500">{error}</p>}
            <div className="flex w-full justify-between mt-4">
              <button type="button" disabled={isLoading} tabIndex={-1} className="border border-white px-4 py-2 rounded-md cursor-pointer" onClick={handleSignUpModalClose}>{t('register.form.cancel')}</button>
              <button type="submit" disabled={isLoading} className={`bg-accent px-4 py-2 text-black rounded-md cursor-pointer hover:bg-accent-hover ${isLoading ? 'bg-accent-hover' : ''} `}>{isLoading ? t('register.form.registering') : t('register.form.registering')}</button>
            </div>
          </form>
        </div>
      )}

      {/* login modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
          <h2 className="text-xl text-accent">log in</h2>
          <form onSubmit={handleLoginSubmit} className="w-2/3 p-4 flex flex-col items-center justify-center lg:w-1/3">
            <input onChange={(e) => setLoginUsername(e.target.value)} value={loginUsername} type="text" placeholder={t('register.form.username')} className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full" />
            <input onChange={(e) => setLoginPassword(e.target.value)} value={loginPassword} type="password" placeholder={t('register.form.password')} className="mt-2 px-4 py-2 rounded-md border-b border-accent w-full" />
            {error && <p className="text-red-500">{error}</p>}
            <div className="flex w-full justify-between mt-4">
              <button type="button" disabled={isLoading} tabIndex={-1} className="border px-4 py-2 border-white rounded-md cursor-pointer" onClick={handleLoginModalClose}>{t('register.form.cancel')}</button>
              <button type="submit" disabled={isLoading} className={`bg-accent px-4 py-2 text-black rounded-md cursor-pointer hover:bg-accent-hover ${isLoading ? 'bg-accent-hover' : ''} `}>{isLoading ? t('login.logging') : t('login.title')}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
