import type { LeadForm } from "./leads";
import { leadDocSchema, type LeadSource } from "./leads";

// NEXT_PUBLIC_* must be referenced literally so Next inlines them at build.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const firebaseConfigured = Object.values(config).every(Boolean);

/** Lazy: the Firebase SDK is only loaded when the form is submitted. */
export async function submitLead(form: LeadForm, source: LeadSource): Promise<void> {
  if (!firebaseConfigured) throw new Error("firebase-not-configured");
  const doc = leadDocSchema.parse({ ...form, source });
  const [{ initializeApp, getApps, getApp }, { getFirestore, collection, addDoc, serverTimestamp }] = await Promise.all([
    import("firebase/app"),
    import("firebase/firestore"),
  ]);
  const app = getApps().length ? getApp() : initializeApp(config);
  await addDoc(collection(getFirestore(app), "leads"), { ...doc, createdAt: serverTimestamp() });
}
