import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { User } from "../utils/types";
import { API_BASE_URL } from "../config";
import i18n from "../utils/i18n";
import { Link } from "react-router-dom";
import ChangeLang from "../components/ChangeLang";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function Admin() {
  const { t } = useTranslation();
  const lang = i18n.language;
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [confirmingUserId, setConfirmingUserId] = useState<number | null>(null);
  const [username, setUsername] = useState<string>('');

  const fetchUser = async () => {
    try {
      const token = Cookies.get('token');
      const response = await fetch(`${API_BASE_URL}/account/verify`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const user = await response.json();
      setUsername(user.username);
    } catch (error) {
      console.error("Error fetching user:", error);
      navigate('/login');
    }
  }

  const fetchAdminData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin`, {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    }
  }

  const handleDeleteUser = async (userId: number) => {
    if (confirmingUserId !== userId) {
      setConfirmingUserId(userId);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/admin/delete/${userId}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      setUsers(users.filter(user => user.id !== userId));
      setConfirmingUserId(null);
    } catch (error) {
      console.error("Error deleting user:", error);
      setConfirmingUserId(null);
    }
  }

  const handleCancelConfirmation = () => {
    setConfirmingUserId(null);
  }

  useEffect(() => {
    fetchUser()
    fetchAdminData();
  }, []);


  return (
    <>
      <div className="flex flex-col items-center justify-center w-full">
        <div className="flex flex-row justify-between items-center w-full px-4 py-2 mb-4 bg-black">
          <Link to={`/profile/${username}`} className="text-accent self-start font-bold">← {t('admin.return')}</Link>
          <div className="flex flex-col items-center justify-center w-full">
            <h1 className="text-4xl font-bold text-accent">{t('admin.title')}</h1>
          </div>
          <ChangeLang />
        </div>
      </div>
      <table className="min-w-full divide-y divide-gray-200" onClick={handleCancelConfirmation}>
        <thead className="bg-background-secondary">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.username')}
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.actualName')}
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.postNumber')}
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Email
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.role')}
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.createdAt')}
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              {t('admin.users.actions')}
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map((user) => {
            const timeAgo = new Date(user.createdAt).toLocaleDateString(lang, {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
            });
            const isAdmin = user.isAdmin ? t('admin.admin') : t('admin.none');
            const isConfirming = confirmingUserId === user.id;
            return (
              <tr key={user.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.username}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.actualName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.posts.length}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                <td className="uppercase px-6 py-4 whitespace-nowrap text-sm text-gray-900">{isAdmin}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{timeAgo}</td>
                <td className="px-2 py-2 whitespace-nowrap text-sm text-black">
                  {!user.isAdmin && (
                    <button
                      className="rounded-md px-4 py-2 bg-red-500 text-white cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteUser(user.id)
                      }}
                    >
                      {isConfirming ? t('admin.confirmDelete') : t('admin.delete')}
                    </button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}
