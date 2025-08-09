import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import { Notification } from '../utils/types';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/Loading';
import NotificationCard from '../components/notifications/NotificationCard';
import Cookies from 'js-cookie'

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const token = Cookies.get("token")
  const { t } = useTranslation();

  const fetchNotifications = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        credentials: 'include',
        
      });
      if (!response.ok) {
        throw new Error('Failed to fetch notifications');
      }
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const setAllRead = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });
      if (!response.ok) {
        throw new Error('Failed to mark all notifications as read');
      }
      setNotifications((prev) =>
        prev.map((notification) => ({ ...notification, seen: true }))
      );
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
    }
  }

  useEffect(() => {
    fetchNotifications();
    setAllRead();
  }, []);

  return (
    <>
      <Header />
      <div className="pb-20 px-4 flex flex-col mx-auto md:w-1/2 lg:px-0 lg:w-1/2 xl:w-1/3">
        <>
          <h1 className="text-accent">{t('notifications.title')}</h1>
          {isLoading ? (
            <Loading />
          ) : notifications.length === 0 ? (
            <p className='mt-4'>{t('notifications.empty')}</p>
          ) : (
            <div className="mt-4 flex mx-auto justify-center w-full">
              <NotificationCard notifications={notifications} />
            </div>
          )}
        </>
      </div>
      <Footer />
    </>

  )
}
