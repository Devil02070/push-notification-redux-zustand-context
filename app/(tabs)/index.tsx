import { Button, Text, View } from 'react-native';

import { useApp } from '@/context/AppContext';
import { useNotification } from '@/context/NotificationContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { decrement, increment } from '@/redux/slices/counter/counterSlice';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { expoPushToken, notification, error } = useNotification()
  const { deviceId } = useApp()
  const count = useAppSelector((state) => state.counter.value)
  const dispatch = useAppDispatch()


  if (error) {
    return <View><Text>{error.message}</Text></View>
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: '#ffffff' }}>Device Id: {deviceId}</Text>
        <Text style={{ color: '#ffffff' }}>Your Expo push token: {expoPushToken}</Text>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#ffffff' }}>Title: {notification && notification.request.content.title} </Text>
          <Text style={{ color: '#ffffff' }}>Body: {notification && notification.request.content.body}</Text>
          <Text style={{ color: '#ffffff' }}>Data: {notification && JSON.stringify(notification.request.content.data)}</Text>
        </View>
        <View>
          <Text>Redux</Text>
          <View>
            <Text style={{ color: '#ffffff' }}>count:{count}</Text>
            <Button title='Inc' onPress={() => dispatch(increment())} />
            <Button title='Dec' onPress={() => dispatch(decrement())} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
