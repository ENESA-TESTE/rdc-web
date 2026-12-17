// Service worker do lembrete do RDC Web (Firebase Cloud Messaging).
// Só mostra a notificação; não guarda nada do RDC.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDW-MCF95jtcJs54nR74wseco2r6x-eDg4",
  authDomain: "sistema-de-gestao-rdc-e-pde.firebaseapp.com",
  projectId: "sistema-de-gestao-rdc-e-pde",
  storageBucket: "sistema-de-gestao-rdc-e-pde.firebasestorage.app",
  messagingSenderId: "1084514234580",
  appId: "1:1084514234580:web:bfbc530f0a54056d3e0b41"
});

firebase.messaging();

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var alvo = "https://enesa-teste.github.io/rdc-web/";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (lista) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].url.indexOf("/rdc-web/") >= 0 && "focus" in lista[i]) return lista[i].focus();
    }
    return clients.openWindow(alvo);
  }));
});
