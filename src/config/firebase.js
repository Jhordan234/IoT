import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Importante añadir esto

const firebaseConfig = {
  apiKey: "AIzaSyD_1igOl8sRTwB4H51L1v_-nOiPCRgLvTM",
  authDomain: "iot-ejemplo1-4346a.firebaseapp.com",
  projectId: "iot-ejemplo1-4346a",
  storageBucket: "iot-ejemplo1-4346a.firebasestorage.app",
  messagingSenderId: "123533177075",
  appId: "1:123533177075:web:b9aa6e922231f2177a8786",
  measurementId: "G-STNQ560NZZ"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // EXPORTA esto para que useSensors lo vea