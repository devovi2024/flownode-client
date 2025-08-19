import { configureStore } from "@reduxjs/toolkit";
import settingsReducer from "../state-slice/SettingSlice";

export const store = configureStore({
  reducer: {
    settings: settingsReducer,
  },
});
