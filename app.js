import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Reemplaza con tu configuración de Firebase.
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
};

const TARGET_LOCATION = { lat: 14.0723, lng: -87.1921 };
const MAX_DISTANCE_METERS = 50;
const ADMIN_EMAILS = ["admin@empresa.com"];

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("message");

const userInfo = document.getElementById("userInfo");
const statusMessage = document.getElementById("statusMessage");
const btnEntrada = document.getElementById("btnEntrada");
const btnSalida = document.getElementById("btnSalida");
const logoutBtn = document.getElementById("logoutBtn");
const myHistoryBody = document.getElementById("myHistoryBody");
const adminSection = document.getElementById("adminSection");
const allHistoryBody = document.getElementById("allHistoryBody");

function setMessage(el, text, isError = false) {
  if (!el) return;
  el.textContent = text;
  el.classList.remove("ok", "error");
  el.classList.add(isError ? "error" : "ok");
}

function toDateTimeString(ts) {
  if (!ts?.toDate) return "Pendiente";
  return ts.toDate().toLocaleString();
}

function calculateDistanceMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Tu navegador no soporta geolocalización."));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
  });
}

async function getLastUserMark(uid) {
  const q = query(
    collection(db, "asistencias"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc"),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].data();
}

async function markAttendance(type) {
  const user = auth.currentUser;
  if (!user) {
    setMessage(statusMessage, "No hay sesión activa.", true);
    return;
  }

  try {
    setMessage(statusMessage, "Obteniendo ubicación...");
    const position = await getCurrentPosition();
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;

    const distance = calculateDistanceMeters(
      lat,
      lng,
      TARGET_LOCATION.lat,
      TARGET_LOCATION.lng
    );

    if (distance > MAX_DISTANCE_METERS) {
      setMessage(
        statusMessage,
        `Fuera de rango. Distancia actual: ${distance.toFixed(1)} m.`,
        true
      );
      return;
    }

    const lastMark = await getLastUserMark(user.uid);
    const lastType = lastMark?.type ?? null;

    if (!lastType && type === "salida") {
      setMessage(statusMessage, "No puedes marcar salida sin una entrada previa.", true);
      return;
    }

    if (lastType === type) {
      setMessage(
        statusMessage,
        `No puedes marcar ${type} dos veces seguidas.`,
        true
      );
      return;
    }

    await addDoc(collection(db, "asistencias"), {
      uid: user.uid,
      email: user.email,
      type,
      lat,
      lng,
      distanceMeters: Number(distance.toFixed(2)),
      createdAt: serverTimestamp(),
    });

    setMessage(statusMessage, `${type.toUpperCase()} registrada correctamente.`);
    await loadMyHistory(user.uid);
    if (ADMIN_EMAILS.includes(user.email ?? "")) {
      await loadAllHistory();
    }
  } catch (error) {
    const message = error?.message || "Error inesperado al marcar asistencia.";
    setMessage(statusMessage, message, true);
  }
}

async function loadMyHistory(uid) {
  if (!myHistoryBody) return;
  myHistoryBody.innerHTML = "";

  const q = query(
    collection(db, "asistencias"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc"),
    limit(50)
  );

  const snap = await getDocs(q);

  if (snap.empty) {
    myHistoryBody.innerHTML =
      '<tr><td colspan="5" class="muted">Sin registros aún.</td></tr>';
    return;
  }

  snap.forEach((doc) => {
    const row = doc.data();
    myHistoryBody.innerHTML += `
      <tr>
        <td>${row.type}</td>
        <td>${toDateTimeString(row.createdAt)}</td>
        <td>${row.lat?.toFixed?.(6) ?? "-"}</td>
        <td>${row.lng?.toFixed?.(6) ?? "-"}</td>
        <td>${row.distanceMeters ?? "-"}</td>
      </tr>
    `;
  });
}

async function loadAllHistory() {
  if (!allHistoryBody) return;
  allHistoryBody.innerHTML = "";

  const q = query(collection(db, "asistencias"), orderBy("createdAt", "desc"), limit(200));
  const snap = await getDocs(q);

  if (snap.empty) {
    allHistoryBody.innerHTML =
      '<tr><td colspan="7" class="muted">Sin registros globales aún.</td></tr>';
    return;
  }

  snap.forEach((doc) => {
    const row = doc.data();
    allHistoryBody.innerHTML += `
      <tr>
        <td>${row.uid}</td>
        <td>${row.email ?? "-"}</td>
        <td>${row.type}</td>
        <td>${toDateTimeString(row.createdAt)}</td>
        <td>${row.lat?.toFixed?.(6) ?? "-"}</td>
        <td>${row.lng?.toFixed?.(6) ?? "-"}</td>
        <td>${row.distanceMeters ?? "-"}</td>
      </tr>
    `;
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();

    if (!email || !password) {
      setMessage(loginMessage, "Completa email y contraseña.", true);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "index.html";
    } catch (error) {
      setMessage(loginMessage, error.message || "No se pudo iniciar sesión.", true);
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
}

if (btnEntrada) {
  btnEntrada.addEventListener("click", () => markAttendance("entrada"));
}

if (btnSalida) {
  btnSalida.addEventListener("click", () => markAttendance("salida"));
}

onAuthStateChanged(auth, async (user) => {
  const onLoginPage = window.location.pathname.endsWith("login.html");

  if (!user) {
    if (!onLoginPage) {
      window.location.href = "login.html";
    }
    return;
  }

  if (onLoginPage) {
    window.location.href = "index.html";
    return;
  }

  if (userInfo) {
    userInfo.textContent = `Usuario: ${user.email}`;
  }

  await loadMyHistory(user.uid);

  const isAdmin = ADMIN_EMAILS.includes(user.email ?? "");
  if (adminSection) {
    adminSection.style.display = isAdmin ? "block" : "none";
  }

  if (isAdmin) {
    await loadAllHistory();
  }
});
