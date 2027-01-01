import { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  sendSignInLinkToEmail,
  signInWithEmailLink
} from 'firebase/auth';
import { auth, db } from '../services/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

const AuthContext = createContext();

// Context hooks intentionally live beside their provider.
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const signup = async (email, password, role = 'owner') => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      role: role,
      createdAt: serverTimestamp()
    });
    setUserData({ email: user.email, role });

    return userCredential;
  };

  const login = async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    const userRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userRef);

    if (userDoc.exists()) {
      setUserData(userDoc.data());
    } else {
      const profile = { email: user.email, role: 'owner', createdAt: serverTimestamp() };
      await setDoc(userRef, profile);
      setUserData({ email: user.email, role: 'owner' });
    }
    return userCredential;
  };

  const sendLoginLink = async (email) => {
    const normalizedEmail = email.trim().toLowerCase();
    const appUrl = (import.meta.env.VITE_APP_URL || window.location.origin).replace(/\/+$/, '');
    await sendSignInLinkToEmail(auth, normalizedEmail, {
      url: `${appUrl}/login`,
      handleCodeInApp: true
    });
    window.localStorage.setItem('veeduledger.emailForSignIn', normalizedEmail);
  };

  const loginWithEmailLink = async (email, link) => {
    const normalizedEmail = email.trim().toLowerCase();
    const userCredential = await signInWithEmailLink(auth, normalizedEmail, link);
    const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
    if (!userDoc.exists()) {
      await signOut(auth);
      throw new Error('No portal profile is linked to this email. Ask your property manager for an invitation.');
    }
    const profile = userDoc.data();
    setUserData(profile);
    window.localStorage.removeItem('veeduledger.emailForSignIn');
    return { userCredential, profile };
  };

  const logout = () => {
    setUserData(null);
    return signOut(auth);
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;

    const userDoc = await getDoc(doc(db, "users", user.uid));
    
    if (!userDoc.exists()) {
      const profile = {
        email: user.email,
        role: 'owner',
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      };
      await setDoc(doc(db, "users", user.uid), profile);
      setUserData({ email: user.email, role: profile.role });
    } else {
      await setDoc(doc(db, "users", user.uid), {
        lastLogin: serverTimestamp()
      }, { merge: true });
      setUserData(userDoc.data());
    }

    return userCredential;
  };

  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        setCurrentUser(user);
        if (user) {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data());
          } else {
            setUserData(null);
          }
        } else {
          setUserData(null);
        }
      } catch (error) {
        console.error("Auth error:", error);
        setUserData(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userData,
    signup,
    login,
    sendLoginLink,
    loginWithEmailLink,
    loginWithGoogle,
    resetPassword,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
