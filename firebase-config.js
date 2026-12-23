
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAhEXWCEgfLYftJoOCFcpbh6qK2edQNvVA",
  authDomain: "ltouchnconnect.firebaseapp.com",
  projectId: "ltouchnconnect",
  storageBucket: "ltouchnconnect.firebasestorage.app",
  messagingSenderId: "46979478823",
  appId: "1:46979478823:web:228fca4e851fc08dd8a502",
  measurementId: "G-3B3VLFQ4DS"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
