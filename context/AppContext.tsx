// import * as SecureStore from 'expo-secure-store';
import { createContext, useContext, useEffect, useState } from "react";
// import { v4 as uuidv4 } from 'uuid';
import { v4 as uuidv4 } from 'uuid';

const DEVICE_ID_KEY = 'device_id';

interface AppContextType {
    deviceId: string | null;
}
const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
    const [deviceId, setDeviceId] = useState<string | null>(null)
    useEffect(() => {
        const getDeviceId = async () => {
            try {
                // let id = await SecureStore.getItemAsync(DEVICE_ID_KEY)
                // if (!id) {
                //     id = uuidv4();
                //     await SecureStore.setItemAsync(DEVICE_ID_KEY, id)
                // }
                const id = uuidv4();
                console.log('device Id', id)
                setDeviceId(id)
            } catch (error) {
                console.log('device Id error:', error)
            }
        }

        getDeviceId()
    }, [])
    return (
        <AppContext.Provider value={{ deviceId }}>
            {children}
        </AppContext.Provider>
    )
}

export const useApp = () => {
    const context = useContext(AppContext)
    if (!context) {
        throw new Error('useApp must be used inside AppProvider')
    }
    return context;
}