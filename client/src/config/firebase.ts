import { initializeApp } from "firebase/app";
import { env } from "./env";

const firebaseApp = initializeApp(env.firebase);

export default firebaseApp;
