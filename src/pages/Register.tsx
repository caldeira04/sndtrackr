import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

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
    setIsSignUpModalOpen(true); 
    setError("");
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
    <div className="bg-black text-main min-h-screen flex flex-col">
      {/* Header */}
      <header className="pt-8 pb-6 px-6 md:px-16">
        <div className="container mx-auto flex justify-between items-center">
          <Link to="/">
            <h1 className="text-4xl font-bold text-accent">sndtrackr</h1>
          </Link>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-6">
        <div className="w-full max-w-lg mx-auto bg-black rounded-xl p-10 shadow-2xl border-2 border-accent">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">{t('landing.pronunciation')}</h2>
            <p className="text-lg text-gray-400">{t('landing.description')}</p>
          </div>
          
          <div className="space-y-6">
            <button 
              className="w-full bg-accent hover:bg-accent-hover text-black font-medium py-3 rounded-md transition-colors duration-300"
              onClick={handleSignUpModalOpen}
            >
              {t('landing.getStarted')}
            </button>
            
            <div className="text-center">
              <p className="text-gray-400 mb-2">{t('login.prompt')}</p>
              <button 
                className="text-accent hover:text-accent-hover transition-colors duration-300 font-medium"
                onClick={handleLoginModalOpen}
              >
                {t('login.title')}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Sign up modal */}
      {isSignUpModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 px-4">
          <div className="bg-black rounded-xl p-8 w-full max-w-md animate-fadeIn border-2 border-accent">
            <h2 className="text-2xl font-bold text-accent mb-6 text-center">{t('register.title')}</h2>
            
            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              <div>
                <input 
                  required 
                  onChange={(e) => setSignUpUsername(e.target.value)} 
                  value={signUpUsername} 
                  type="text" 
                  placeholder={t('register.form.username')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              <div>
                <input 
                  required 
                  onChange={(e) => setSignUpActualName(e.target.value)} 
                  value={signUpActualName} 
                  type="text" 
                  placeholder={t('register.form.actualName')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              <div>
                <input 
                  required 
                  onChange={(e) => setSignUpEmail(e.target.value)} 
                  value={signUpEmail} 
                  type="email" 
                  placeholder={t('register.form.email')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              <div>
                <label 
                  htmlFor="profileImage" 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent flex items-center cursor-pointer text-gray-400"
                >
                  {signUpProfileImage ? signUpProfileImage.name : t('register.form.profileImage')}
                  <input 
                    id="profileImage" 
                    onChange={(e) => setSignUpProfileImage(e.target.files?.[0] || null)} 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                  />
                </label>
              </div>
              
              <div>
                <input 
                  required 
                  onChange={(e) => setSignUpPassword(e.target.value)} 
                  value={signUpPassword} 
                  type="password" 
                  placeholder={t('register.form.password')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              {error && (
                <div className="p-3 bg-red-900 bg-opacity-30 rounded-md">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}
              
              <div className="flex justify-between pt-4">
                <button 
                  type="button" 
                  disabled={isLoading} 
                  tabIndex={-1} 
                  className="px-6 py-3 border border-accent text-accent rounded-md hover:bg-teal-dark hover:bg-opacity-30 transition-colors" 
                  onClick={handleSignUpModalClose}
                >
                  {t('register.form.cancel')}
                </button>
                
                <button 
                  type="submit" 
                  disabled={isLoading} 
                  className={`bg-accent hover:bg-accent-hover text-black px-6 py-3 rounded-md transition-colors ${isLoading ? 'opacity-70' : ''}`}
                >
                  {isLoading ? t('register.form.registering') : t('register.form.registering')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Login modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 px-4">
          <div className="bg-black rounded-xl p-8 w-full max-w-md animate-fadeIn border-2 border-accent">
            <h2 className="text-2xl font-bold text-accent mb-6 text-center">{t('login.title')}</h2>
            
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <input 
                  required
                  onChange={(e) => setLoginUsername(e.target.value)} 
                  value={loginUsername} 
                  type="text" 
                  placeholder={t('register.form.username')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              <div>
                <input 
                  required
                  onChange={(e) => setLoginPassword(e.target.value)} 
                  value={loginPassword} 
                  type="password" 
                  placeholder={t('register.form.password')} 
                  className="w-full px-4 py-3 rounded-md bg-black border-b-2 border-accent focus:outline-none focus:border-accent-hover transition-colors" 
                />
              </div>
              
              {error && (
                <div className="p-3 bg-red-900 bg-opacity-30 rounded-md">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}
              
              <div className="flex justify-between pt-4">
                <button 
                  type="button" 
                  disabled={isLoading} 
                  tabIndex={-1} 
                  className="px-6 py-3 border border-accent text-accent rounded-md hover:bg-teal-dark hover:bg-opacity-30 transition-colors" 
                  onClick={handleLoginModalClose}
                >
                  {t('register.form.cancel')}
                </button>
                
                <button 
                  type="submit" 
                  disabled={isLoading} 
                  className={`bg-accent hover:bg-accent-hover text-black px-6 py-3 rounded-md transition-colors ${isLoading ? 'opacity-70' : ''}`}
                >
                  {isLoading ? t('login.logging') : t('login.title')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
