import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAVAYbRRtbCOKMzLCXPFwb2KRCACCuRpH0",
  authDomain: "ai-comparator-a7fcb.firebaseapp.com",
  projectId: "ai-comparator-a7fcb",
  storageBucket: "ai-comparator-a7fcb.firebasestorage.app",
  messagingSenderId: "890539597414",
  appId: "1:890539597414:web:89cbcfc3672acf206057a7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);