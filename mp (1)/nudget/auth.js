// auth.js
const firebaseConfig = {
    // Add your Firebase config here
    apiKey: "AIzaSyBZgcpLTqlS3zL5OD4iQ7r1YH--MXWueFQ",
    authDomain: "billbudget-c75c2.firebaseapp.com",
    projectId: "billbudget-c75c2",
    storageBucket: "billbudget-c75c2.firebasestorage.app",
    messagingSenderId: "995487884086",
    appId: "1:995487884086:web:c843527882c73703f5c997"
};

const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

auth.onAuthStateChanged(user => {
    if (!user && !['register.html', 'login.html'].includes(window.location.pathname.split('/').pop())) {
        window.location.href = 'login.html';
    }
});

if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        if (!email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) {
            alert('Invalid email format');
            return;
        }
        auth.createUserWithEmailAndPassword(email, password)
            .then(() => window.location.href = 'login.html')
            .catch(error => alert(error.message));
    });
}

if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', e => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        auth.signInWithEmailAndPassword(email, password)
            .then(() => window.location.href = 'dashboard.html')
            .catch(error => alert(error.message));
    });
}

function logout() {
    auth.signOut().then(() => window.location.href = 'login.html');
}