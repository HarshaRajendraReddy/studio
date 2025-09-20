// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-1418459096-4a3d6",
  "appId": "1:600797552675:web:13f10930eb15fe5ef29196",
  "apiKey": "AIzaSyBo1f7t3ki_Vl7vw5f1LeJp2vRGrmfX-bQ",
  "authDomain": "studio-1418459096-4a3d6.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "600797552675"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
