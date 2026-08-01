import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {

  apiKey: "AIzaSyDMysPHFRwGjZVXTEaQcxlta4QNpa8r0sI",

  authDomain:
  "muhammad-asim-portfolio.firebaseapp.com",

  projectId:
  "muhammad-asim-portfolio",

  storageBucket:
  "muhammad-asim-portfolio.firebasestorage.app",

  messagingSenderId:
  "821703307875",

  appId:
  "1:821703307875:web:9be63285162cf8c8d8fe56"

};


const app =
initializeApp(firebaseConfig);


export const db =
getFirestore(app);


export const auth =
getAuth(app);