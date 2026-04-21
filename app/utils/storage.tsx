import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeData = async (key: string, value: any): Promise<void> => {
  try {
    const stringValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, stringValue);
  } catch (error) {
    throw error;
  }
};

export const getData = async (key: string): Promise<any> => {
  try {
    const stringValue = await AsyncStorage.getItem(key);
    return stringValue !== null ? JSON.parse(stringValue) : null;
  } catch (error) {
    throw error;
  }
};