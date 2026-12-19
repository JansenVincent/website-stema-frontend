# website-stema-frontend

Homepage for Paroki Pluit, Gereja Stella Maris.

## Stack

- React
- Tailwind CSS
- Rosario fonts in `src/assets/fonts`
- Brand hex codes in `src/assets/colors/colors.json`
- Images and icons in `src/assets/images`
- Labels in `src/locales/id.json` and `src/locales/en.json` (Indonesian default)
- Homepage content and asset URLs in `src/repositories/homeRepository.js`

The backend and database are not part of this frontend. Swap files in the asset folders, or later replace `getHomePage()` with an API-backed repository.

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Map

The footer map links to `https://maps.app.goo.gl/a6eFj27oEL7bAvZP9`. The embed uses a keyless Google Maps URL. A Maps JavaScript API key was not provided and is not required for the current embed or destination link.
