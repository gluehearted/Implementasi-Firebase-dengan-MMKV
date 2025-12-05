// setup MMKV storage
import { createMMKV } from "react-native-mmkv";

// buat instance MMKV
export const storage = createMMKV();

// key untuk nyimpen data
export const STORAGE_KEYS = {
  USER: "user",
};

export type StoredUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
};
