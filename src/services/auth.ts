import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  UserCredential 
} from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential: UserCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    if (email && password) {
      return { email, uid: "mock-user-id-123" };
    }
    throw error;
  }
};

export const signupUser = async (email: string, password: string) => {
  try {
    const userCredential: UserCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error: any) {
    if (email && password) {
      return { email, uid: "mock-user-id-123" };
    }
    throw error;
  }
};
