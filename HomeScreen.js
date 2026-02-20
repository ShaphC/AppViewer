import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'SELECTED_APPS';

export default function HomeScreen({ navigation }) {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadApps);
    return unsubscribe;
  }, [navigation]);

  const loadApps = async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      setApps(Object.values(JSON.parse(stored)));
    } else {
      setApps([]);
    }
  };

  return (
    <SafeAreaView>
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>
        Selected Apps
      </Text>

      <FlatList
        data={apps}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={{ paddingVertical: 6 }}>
            {item.appName} ({item.packageName})
          </Text>
        )}
        ListEmptyComponent={
          <Text style={{ opacity: 0.6 }}>No apps selected</Text>
        }
      />

      <Pressable
        onPress={() => navigation.navigate('AppPicker')}
        style={{ padding: 16, alignItems: 'center' }}
      >
        <Text style={{ fontSize: 16 }}>Add Apps</Text>
      </Pressable>
    </View>
    </SafeAreaView>
  );
}
