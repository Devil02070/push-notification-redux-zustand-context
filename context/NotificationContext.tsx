import { registerForPushNotificationsAsync } from "@/utils/notifications";
import * as Notifications from "expo-notifications";
import { router } from "expo-router";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface NotificationContextType {
    expoPushToken: string | undefined;
    notification: Notifications.Notification | null;
    error: Error | null;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error(
            "useNotification must be used within a NotificationProvider"
        );
    }
    return context;
};

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
    const [expoPushToken, setExpoPushToken] = useState<string | undefined>();
    const [notification, setNotification] = useState<Notifications.Notification | null>(null);
    const [error, setError] = useState<Error | null>(null);

    const notificationListener = useRef<Notifications.EventSubscription | null>(null);
    const responseListener = useRef<Notifications.EventSubscription | null>(null);

    useEffect(() => {
        registerForPushNotificationsAsync()
            .then((token) => {
                setExpoPushToken(token);
                if (token) {
                    console.log("Push token:", token);
                }
            })
            .catch((error) => {
                console.error("Failed to get push token:", error);
                setError(error);
            });

        notificationListener.current =
            Notifications.addNotificationReceivedListener((notification) => {
                console.log("Notification Received:", notification);
                setNotification(notification);
            });

        responseListener.current =
            Notifications.addNotificationResponseReceivedListener((response) => {
                const data = response.notification.request.content.data;
                console.log("Notification Tapped:", response);

                // Handle navigation or actions based on notification data
                if (data?.type === 'chat') {
                    router.push(`/(tabs)/explore`);
                }
                // if (data?.type === 'order') {
                //     router.push(`/orders/${data.orderId}`);
                // }
                console.log("Data:", data);
            });

        return () => {
            notificationListener.current?.remove();
            responseListener.current?.remove();
        };
    }, []);

    return (
        <NotificationContext.Provider value={{ expoPushToken, notification, error }}>
            {children}
        </NotificationContext.Provider>
    );
};