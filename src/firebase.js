// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtqOqfmC0L1LIPRBPoqiisDUdavgbVWrg",
  authDomain: "booking-demo-abb96.firebaseapp.com",
  projectId: "booking-demo-abb96",
  storageBucket: "booking-demo-abb96.appspot.com", // ✅ corrected
  messagingSenderId: "301117783831",
  appId: "1:301117783831:web:e490385b93bee1420f8152"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);