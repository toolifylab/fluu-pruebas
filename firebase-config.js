// ═══════════════════════════════════════════════════════════════
//  CONFIGURACIÓN DE TU ENTORNO DE PRUEBAS
//  Reemplaza cada PEGA_AQUI con tus datos. Deja las comillas '...'
//  y las comas tal como están. Guarda con "Commit changes".
// ═══════════════════════════════════════════════════════════════
window.FLUU_CONFIG = {

  // 1) Datos de tu app web de Firebase
  //    (Firebase → engranaje → Configuración del proyecto → Tus apps)
  firebase: {
    apiKey: 'AIzaSyB4S13hJHMFduc0u0457TeZWShyu30l3Gc',
    authDomain: 'fluu-pruebas.firebaseapp.com',
    projectId: 'fluu-pruebas',
    storageBucket: 'fluu-pruebas.firebasestorage.app',
    messagingSenderId: '73745549120',
    appId: '1:73745549120:web:52d83edb30ec7398b41ca5'
  },

  // 2) Correo del administrador: el mismo que creaste en
  //    Firebase → Authentication → Users → Add user
  adminEmail: 'toolifylab26@gmail.com',

  // 3) Dirección donde queda publicada esta app de pruebas
  //    (cambia TU-USUARIO por tu usuario de GitHub)
  fluuUrl: 'https://toolifylab.github.io/fluu-pruebas/',

  // 4) Dirección de tu página de planes (botón "Ver planes")
  planesUrl: 'https://toolifylab.github.io/',
  workerUrl: 'https://toolifylab-pagos.toolifylab26.workers.dev/',
  
  // 5) Clave pública de notificaciones (Firebase → Cloud Messaging → Certificados push web)
  vapidKey: 'BJRXkz-5pdB24ykXPLAQMNTcO5wz6YC9RoTc0Qs_vuYGMA-1Jw_sgxeU_LC7IkdbEUnMThMORrCIkJmgdamCrNA'

};
