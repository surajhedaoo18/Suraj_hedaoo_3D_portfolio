import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  getDocs,
  collection,
  onSnapshot,
  getDocFromServer,
  deleteDoc
} from 'firebase/firestore';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import { SiteSettings, ContactMessage, Project, CategoryItem } from '../types';
import { DEFAULT_CATEGORIES } from '../data/portfolioData';

// Initialize Firebase App
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// CRITICAL: Initialize Firestore with the applet's database ID
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

// Ensure Firebase Auth is signed in for admin write operations
export async function ensureFirebaseAuth(): Promise<User | null> {
  if (auth.currentUser) return auth.currentUser;
  try {
    const userCred = await signInAnonymously(auth);
    return userCred.user;
  } catch (error) {
    console.error('Failed to sign in anonymously to Firebase Auth:', error);
    return null;
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection check
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

// Run connection test on init
testConnection();

// --- Site Settings Firestore Operations ---
const SETTINGS_COLLECTION = 'siteSettings';
const GLOBAL_DOC_ID = 'global';

export async function getSiteSettingsFromFirestore(): Promise<SiteSettings | null> {
  const path = `${SETTINGS_COLLECTION}/${GLOBAL_DOC_ID}`;
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, GLOBAL_DOC_ID);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as SiteSettings;
    }
    return null;
  } catch (error) {
    console.warn('Fetching site settings skipped or unauthenticated:', error);
    return null;
  }
}

export async function saveSiteSettingsToFirestore(settings: SiteSettings): Promise<boolean> {
  await ensureFirebaseAuth();
  if (!auth.currentUser) {
    console.warn('Skipping Firestore save site settings: user not authenticated');
    return false;
  }
  const path = `${SETTINGS_COLLECTION}/${GLOBAL_DOC_ID}`;
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, GLOBAL_DOC_ID);
    const cleanSettings = JSON.parse(JSON.stringify(settings));
    await setDoc(docRef, cleanSettings, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export function subscribeToSiteSettings(callback: (settings: SiteSettings) => void) {
  const path = `${SETTINGS_COLLECTION}/${GLOBAL_DOC_ID}`;
  try {
    const docRef = doc(db, SETTINGS_COLLECTION, GLOBAL_DOC_ID);
    return onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          callback(docSnap.data() as SiteSettings);
        }
      },
      (error) => {
        console.warn('Realtime settings subscription warning:', error.message);
      }
    );
  } catch (e) {
    console.warn('Realtime settings subscription skipped:', e);
    return () => {};
  }
}

// --- Categories Firestore Operations ---
const CATEGORIES_COLLECTION = 'categories';

export async function getCategoriesFromFirestore(): Promise<CategoryItem[]> {
  try {
    const querySnap = await getDocs(collection(db, CATEGORIES_COLLECTION));
    return querySnap.docs.map(doc => doc.data() as CategoryItem);
  } catch (error) {
    console.warn('Fetching categories skipped or unauthenticated:', error);
    return [];
  }
}

export async function saveCategoriesToFirestore(categories: CategoryItem[]): Promise<boolean> {
  await ensureFirebaseAuth();
  if (!auth.currentUser) {
    console.warn('Skipping Firestore save categories: user not authenticated');
    return false;
  }
  try {
    for (const cat of categories) {
      const cleanCat = JSON.parse(JSON.stringify(cat));
      await setDoc(doc(db, CATEGORIES_COLLECTION, cat.id), cleanCat);
    }
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, CATEGORIES_COLLECTION);
    return false;
  }
}

export function subscribeToCategories(callback: (categories: CategoryItem[]) => void) {
  try {
    return onSnapshot(
      collection(db, CATEGORIES_COLLECTION),
      (snapshot) => {
        const cats = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CategoryItem));
        callback(cats);
      },
      (error) => {
        console.warn('Realtime categories subscription warning:', error.message);
      }
    );
  } catch (e) {
    console.warn('Realtime categories subscription skipped:', e);
    return () => {};
  }
}

// --- Projects Firestore Operations ---
const PROJECTS_COLLECTION = 'projects';

export async function getProjectsFromFirestore(): Promise<Project[]> {
  try {
    const querySnap = await getDocs(collection(db, PROJECTS_COLLECTION));
    return querySnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
  } catch (error) {
    console.warn('Fetching projects skipped or unauthenticated:', error);
    return [];
  }
}

export async function saveProjectToFirestore(project: Project): Promise<boolean> {
  await ensureFirebaseAuth();
  const path = `${PROJECTS_COLLECTION}/${project.id}`;
  try {
    const docRef = doc(db, PROJECTS_COLLECTION, project.id);
    const cleanProj = JSON.parse(JSON.stringify(project));
    await setDoc(docRef, cleanProj);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return false;
  }
}

export async function deleteProjectFromFirestore(projectId: string): Promise<boolean> {
  await ensureFirebaseAuth();
  const path = `${PROJECTS_COLLECTION}/${projectId}`;
  try {
    const docRef = doc(db, PROJECTS_COLLECTION, projectId);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    return false;
  }
}

export function subscribeToProjects(callback: (projects: Project[]) => void) {
  try {
    return onSnapshot(
      collection(db, PROJECTS_COLLECTION),
      (snapshot) => {
        const projs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        callback(projs);
      },
      (error) => {
        console.warn('Realtime projects subscription warning:', error.message);
      }
    );
  } catch (e) {
    console.warn('Realtime projects subscription skipped:', e);
    return () => {};
  }
}

// --- Messages Firestore Operations ---
const MESSAGES_COLLECTION = 'messages';

export async function saveContactMessageToFirestore(msg: ContactMessage): Promise<boolean> {
  const path = `${MESSAGES_COLLECTION}/${msg.id}`;
  try {
    const docRef = doc(db, MESSAGES_COLLECTION, msg.id);
    const cleanMsg = JSON.parse(JSON.stringify(msg));
    await setDoc(docRef, cleanMsg);
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
    return false;
  }
}

export async function getContactMessagesFromFirestore(): Promise<ContactMessage[]> {
  try {
    const querySnap = await getDocs(collection(db, MESSAGES_COLLECTION));
    return querySnap.docs.map(doc => doc.data() as ContactMessage);
  } catch (error) {
    console.warn('Fetching contact messages skipped or unauthenticated:', error);
    return [];
  }
}

export async function deleteContactMessageFromFirestore(msgId: string): Promise<boolean> {
  await ensureFirebaseAuth();
  if (!auth.currentUser) {
    console.warn('Skipping Firestore delete message: user not authenticated');
    return false;
  }
  const path = `${MESSAGES_COLLECTION}/${msgId}`;
  try {
    await deleteDoc(doc(db, MESSAGES_COLLECTION, msgId));
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
    return false;
  }
}

export async function markContactMessageReadInFirestore(msgId: string, read: boolean = true): Promise<boolean> {
  await ensureFirebaseAuth();
  if (!auth.currentUser) {
    console.warn('Skipping Firestore update message: user not authenticated');
    return false;
  }
  const path = `${MESSAGES_COLLECTION}/${msgId}`;
  try {
    await setDoc(doc(db, MESSAGES_COLLECTION, msgId), { read }, { merge: true });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
    return false;
  }
}

export function subscribeToContactMessages(callback: (messages: ContactMessage[]) => void) {
  try {
    return onSnapshot(
      collection(db, MESSAGES_COLLECTION),
      (snapshot) => {
        const msgs = snapshot.docs.map(doc => doc.data() as ContactMessage);
        callback(msgs);
      },
      (error) => {
        console.warn('Realtime messages subscription skipped or unauthenticated:', error.message);
      }
    );
  } catch (e) {
    console.warn('Realtime messages subscription skipped:', e);
    return () => {};
  }
}

// --- Database Initialization ---
export async function ensureMinimalSiteSettingsExist(
  defaultSettings: SiteSettings,
  defaultCategories: CategoryItem[] = DEFAULT_CATEGORIES
): Promise<{ siteSettings: SiteSettings; categories: CategoryItem[]; projects: Project[] }> {
  await ensureFirebaseAuth();
  let settings = await getSiteSettingsFromFirestore();
  let categories = await getCategoriesFromFirestore();
  const projects = await getProjectsFromFirestore();

  if (!settings || !settings.artistName) {
    await saveSiteSettingsToFirestore(defaultSettings);
    settings = defaultSettings;
  }

  if (!categories || categories.length === 0) {
    await saveCategoriesToFirestore(defaultCategories);
    categories = defaultCategories;
  }

  return { siteSettings: settings, categories, projects };
}

// Deprecated seed function alias for backwards compatibility (no sample project/category seeding)
export async function seedDefaultDataIfEmpty(
  defaultSettings: SiteSettings,
  _defaultCategories?: CategoryItem[],
  _defaultProjects?: Project[]
): Promise<{ siteSettings: SiteSettings; categories: CategoryItem[]; projects: Project[] }> {
  return ensureMinimalSiteSettingsExist(defaultSettings);
}


// --- Auth Operations ---
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error('Google Sign-In failed:', error);
    throw error;
  }
}

export async function logOutFirebase() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

export function subscribeToAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

