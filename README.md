# infourense

Landing estática para agrupar apps relacionadas coa cidade de Ourense.

## Tecnoloxía

- HTML
- Bootstrap 5 por CDN
- CSS propio lixeiro
- JavaScript vanilla (sen API nin backend)

## Estrutura

- `index.html`: estrutura principal e bloques traducibles
- `styles.css`: estilos visuais
- `app.js`: i18n e render das tarxetas

## Idiomas

- Galego (`gl`) por defecto
- Castelán (`es`)
- Inglés (`en`)

## Engadir unha app

Edita o array `apps` en `app.js`:

```js
{
  url: 'https://exemplo.com',
  category: { gl: 'Categoría', es: 'Categoría', en: 'Category' },
  name: { gl: 'Nome', es: 'Nombre', en: 'Name' },
  description: {
    gl: 'Descrición breve',
    es: 'Descripción breve',
    en: 'Short description'
  }
}
```

## Despregamento en GitHub Pages

1. Sube este repositorio a GitHub.
2. Vai a `Settings > Pages`.
3. En `Build and deployment`, escolle `Deploy from a branch`.
4. Selecciona a branch (`main`) e o cartafol raíz (`/root`).
5. Garda os cambios e espera a URL publicada.
