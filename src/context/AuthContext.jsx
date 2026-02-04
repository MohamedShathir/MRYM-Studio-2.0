import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  sendPasswordResetEmail,
  deleteUser
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, deleteDoc, arrayUnion, arrayRemove } from 'firebase/firestore'; // Added array tools

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Signup
  async function signup(email, password, userDetails) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await setDoc(doc(db, "users", user.uid), {
      email: email,
      firstName: userDetails.firstName,
      lastName: userDetails.lastName,
      phone: userDetails.phone,
      address: userDetails.address,
      wishlist: [], // Init empty wishlist
      createdAt: new Date()
    });
    return user;
  }

  // Login
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // Logout
  function logout() {
    return signOut(auth);
  }

  function resetPassword(email) {
    return sendPasswordResetEmail(auth, email);
  }

  async function updateUserProfile(uid, data) {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, data);
    setCurrentUser(prev => ({ ...prev, ...data }));
  }

  async function deleteAccount() {
    const user = auth.currentUser;
    if (user) {
      await deleteDoc(doc(db, "users", user.uid));
      await deleteUser(user);
    }
  }

  // NEW: Toggle Wishlist Item
  async function toggleWishlist(product) {
    if (!currentUser) return;
    const userRef = doc(db, "users", currentUser.uid);
    
    // Check if item is already in wishlist (compare by name or ID)
    // Note: Since Sheets doesn't force unique IDs, we use Name + Price as a composite key check
    const isPresent = currentUser.wishlist?.some(item => item.name === product.name);

    if (isPresent) {
      // Remove it
      // We have to find the EXACT object to remove it with arrayRemove, 
      // but simpler is to filter and update the whole array for safety with custom objects
      const newWishlist = currentUser.wishlist.filter(item => item.name !== product.name);
      
      await updateDoc(userRef, { wishlist: newWishlist });
      setCurrentUser({ ...currentUser, wishlist: newWishlist });
    } else {
      // Add it
      await updateDoc(userRef, {
        wishlist: arrayUnion(product)
      });
      // Update local state immediately
      const newWishlist = [...(currentUser.wishlist || []), product];
      setCurrentUser({ ...currentUser, wishlist: newWishlist });
    }
  }

  // Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setCurrentUser({ ...user, ...docSnap.data() });
        } else {
          setCurrentUser(user);
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    signup,
    login,
    logout,
    resetPassword,
    updateUserProfile,
    deleteAccount,
    toggleWishlist // Exporting the new function
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}