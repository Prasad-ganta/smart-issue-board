1.Why did you choose the frontend stack you used?

I chose React.js as the frontend stack because:

It provides component-based architecture, which makes the UI modular and easy to maintain.

It has a large ecosystem and community support, so integrating with Firebase is straightforward.

React works well with state management libraries (like Context API or Redux) and real-time data fetching from Firestore.

I am familiar with React, which reduced development time and helped me focus on implementing features instead of learning a new framework.

2️⃣ Explain your Firestore data structure

Based on the project (Smart Issue Board), the Firestore structure is:
/users/{userId}
  ├── name
  ├── email
  ├── role
  ├── createdAt

/issues/{issueId}
  ├── title
  ├── description
  ├── status
  ├── createdBy (reference to users/{userId})
  ├── assignedTo (reference to users/{userId}, optional)
  ├── createdAt
  ├── updatedAt

3️⃣ Explain how you handled similar issues

While building the app, I faced multiple Firebase and environment issues:

Firebase exports not found

Issue: export 'db' / 'auth' was not found in './firebase'.

Fix: Updated firebase.js to correctly export auth and db:

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);


Auth/configuration not found

Issue: Firebase SDK could not read .env values.

Fix: Ensured .env file is at the project root and variable names are prefixed with REACT_APP_. Also restarted the dev server after any .env changes.

npm start ENOENT package.json error

Issue: Could not start project because package.json was missing.

Fix: Made sure the correct directory smart-issue-board is opened, and all project files are extracted properly.

4️⃣ Mention what was confusing or challenging

Configuring Firebase with React, especially environment variables, was tricky.

Understanding which Firebase modules (auth, firestore) to import and export caused repeated errors.

Debugging npm start issues due to missing or mislocated package.json was confusing at first.

Handling asynchronous Firestore calls in React components required careful state management to avoid undefined errors.

5️⃣ Mention what you would improve next

Implement better error handling for Firebase auth and Firestore fetches.

Add user role-based access control for admin vs. normal users.

Improve UI/UX by showing loading states while fetching data.

Integrate React Router v6 more efficiently for protected routes.

Automate environment variable verification to prevent auth/configuration-not-found errors.
