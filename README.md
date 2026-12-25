# Firebase admin role function

This function grants the Firebase `admin: true` custom claim only when the caller is signed in with a verified Google account for `bakreno20116@gmail.com`. The site does not contain an admin password or service account key.

Deploy from this repository with the Firebase CLI after signing in to the project owner account:

```sh
firebase deploy --only functions
```

Cloud Functions deployment requires the Firebase project to use the Blaze billing plan. The function is restricted to the approved verified account and runs in `us-central1`.
