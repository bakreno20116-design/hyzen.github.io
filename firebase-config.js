// Firebase web-app settings are public identifiers. Access control must be
// enforced by Firebase Authentication claims and database security rules.
(function () {
    const config = {
        apiKey: "AIzaSyCYRUWXwT6oDXkbIIlBPx2ZjmzZytwG7UY",
        authDomain: "gen-lang-client-0890631549.firebaseapp.com",
        projectId: "gen-lang-client-0890631549",
        storageBucket: "gen-lang-client-0890631549.firebasestorage.app",
        messagingSenderId: "796217300666",
        appId: "1:796217300666:web:447e949126a7c13c4a5483",
        measurementId: "G-LFGS80DD0K"
    };

    window.HYZEN_FIREBASE_CONFIG = Object.freeze(config);
    window.getHyzenFirebaseAuth = function () {
        if (!window.firebase || !firebase.auth) return null;
        if (!firebase.apps.length) firebase.initializeApp(config);
        return firebase.auth();
    };
})();
