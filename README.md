# Alexandra Cranta — Personal Development Coach

A responsive coaching website and interactive client-portal prototype with an original visual identity.

## Preview

Open `index.html` directly in a browser, or run a local static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

Pages:

- `index.html` — public coaching website
- `login.html` — registration and login prototype
- `portal.html` — appointments, programme, contracts, notes and billing

## Important production boundary

The client portal is currently a front-end prototype. It uses browser storage only to personalise the preview and does not provide real authentication, secure records, Google Calendar booking, electronic signatures, email delivery or Stripe payments.

Do not collect real client information with this version. See `docs/production-foundation.md` for the backend architecture, data model, integration flow and security/compliance gates required before launch.

## Customise

- Replace the fictional name and contact details in `index.html`.
- Alexandra's portrait is stored at `assets/alexandra-cranta.jpeg` and used in the hero and biography sections.
- Connect the contact form to the chosen transactional email or CRM service.
