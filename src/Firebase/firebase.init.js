// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: 'AIzaSyCwGacktJRxOTvHFUa5HdEN5UQNc1czimM',
    authDomain: 'email-password-auth-fcda1.firebaseapp.com',
    projectId: 'email-password-auth-fcda1',
    storageBucket: 'email-password-auth-fcda1.firebasestorage.app',
    messagingSenderId: '857782608861',
    appId: '1:857782608861:web:a32e4621a7763b968d8c34',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
