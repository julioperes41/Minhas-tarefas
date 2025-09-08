import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todos_v1';

export async function loadTodos() {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    return [];
  }
}

export async function saveTodos(todos) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    // ignore
  }
}


