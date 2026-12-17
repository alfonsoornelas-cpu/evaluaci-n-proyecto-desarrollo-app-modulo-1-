# Proyecto NativeScript: proyecto que debe incluir 

App basada en el template drawer-navigation-ng.:

- Módulo `tareas` con su submódulo de ruteo, integrado al side drawer
- Dos componentes: lista de tareas y detalle
- Servicio `TareasService` con inyección de dependencias global
- Vista con `*ngFor`
- Estilos distintos para Android e iOS (`.android.css` y `.ios.css`)
- Ícono personalizado en `App_Resources`
- Código que asigna un valor solo en Android (`isAndroid`)
