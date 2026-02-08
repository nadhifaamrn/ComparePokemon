// yang memegang data

import { createStore } from "redux";
import rootReducer from "./rootReducer";

// aktifin redux di browser
const devtools =
  (window as any).__REDUX_DEVTOOLS_EXTENSION__ &&
  (window as any).__REDUX_DEVTOOLS_EXTENSION__();

// membuat store
// 1. rootReducer -> otak yang sudah digabung
// 2. alat bantu debugging
export const store = createStore(
    rootReducer, devtools
);

console.log("STORE", store);

export default store; // agar bisa dipakai oleh provider di main.tsx