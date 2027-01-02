/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

// Without the key the logger keeps its records in memory and sends nothing.
const apiKey = process.env.FIREBASE_API_KEY ?? '';

export const FIREBASE_ECOSYSTEM_CONFIG = {
  projectId: 'hopem-software-cloud',
  projectNumber: '691994382715',
  apiKey,
  appId: '1:691994382715:web:e2124c561fffcadb232dde',
  authDomain: 'hopem-software-cloud.firebaseapp.com',
  storageBucket: 'hopem-software-cloud.firebasestorage.app',
  messagingSenderId: '691994382715',
  firestoreBaseUrl: 'https://firestore.googleapis.com/v1/projects/hopem-software-cloud/databases/(default)/documents',
  errorReportingUrl: `https://clouderrorreporting.googleapis.com/v1beta1/projects/hopem-software-cloud/events:report?key=${apiKey}`
};
