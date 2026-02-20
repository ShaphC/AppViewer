import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getInstalledApps } from '@zecky-dev/react-native-app-list';

const STORAGE_KEY = 'SELECTED_APPS';

export default function App({ navigation }) {
  const [apps, setApps] = useState([]);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    loadApps();
    loadSelected();
  }, []);

  const loadApps = async () => {
    const installed = await getInstalledApps();
    setApps(installed);
  };

  const loadSelected = async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) setSelected(JSON.parse(stored));
  };

  const toggleApp = async (id, app) => {
    const updated = { ...selected };

    if (updated[id]) {
      delete updated[id];
    } else {
      updated[id] = app;
    }

    setSelected(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={apps}
        keyExtractor={(item, index) => `${item.packageName}-${index}`}
        renderItem={({ item, index }) => {
          const id = `${item.packageName}-${index}`;
          const checked = !!selected[id];

          return (
            <Pressable
              onPress={() => toggleApp(id, item)}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingVertical: 12,
                borderBottomWidth: 0.5,
              }}
            >
              <Text>
                {item.appName} ({item.packageName})
              </Text>
              <Text>{checked ? '☑️' : '⬜️'}</Text>
            </Pressable>
          );
        }}
      />

      <Pressable
        onPress={() => navigation.navigate(HomeScreen)}
        style={{ padding: 16, alignItems: 'center' }}
      >
        <Text style={{ fontSize: 16 }}>Done</Text>
      </Pressable>
    </View>
  );
}
