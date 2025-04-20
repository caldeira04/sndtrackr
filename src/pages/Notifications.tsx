import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import { Notification } from '../utils/types';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Loading from '../components/Loading';
import NotificationCard from '../components/notifications/NotificationCard';

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_BASE_URL}/notifications`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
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
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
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
      <div className="pb-20 flex flex-col items-center justify-center">
        <h1 className="text-2xl my-4">notifications</h1>
        {isLoading ? (
          <Loading />
        ) : notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          <>
            <div className="flex justify-end w-full max-w-md">
            </div>
            <NotificationCard notifications={notifications} />
          </>
        )}
      </div>
      <Footer />
    </>

  )
}
