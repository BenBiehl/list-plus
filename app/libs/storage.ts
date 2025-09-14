import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "listApp:data";

export async function saveData(data: any) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function loadData() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : { categories: [], lists: [] };
}
