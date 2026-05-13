Tareas:
- Genera variables globales utilizando useContext & useReducer (store, dispatch)
- Modifica el componente 'my-app/src/app/page.tsx' que:
  - permita elegir uno de los 'students'
  - enviar el estudiante seleccionado al store
  - visualice el estudiante seleccionado en el componente Navbar y Footer
- Muestra la 'cohorte' en el componente Navbar y Footer

storeInitial:
```js
  {
    cohorte: 'Latam 01',
    students: [
      {
        name: 'Ana Torres',
        isActive: true,
        country: 'Chile'
      },
      {
        name: 'Luis Martinez',
        isActive: false,
        country: 'Argentina'
      },
      {
        name: 'Camila Rojas',
        isActive: true,
        country: 'Peru'
      },
      {
        name: 'Javier Gomez',
        isActive: false,
        country: 'Colombia'
      },
      {
        name: 'Sofia Herrera',
        isActive: true,
        country: 'Mexico'
      }
    ],
    userSelected: {}
  }
```

