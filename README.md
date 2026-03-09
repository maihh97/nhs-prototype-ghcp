# A&E Translation & Triage Service — NHS Prototype

This repository contains an NHS prototype for the **A&E Translation & Triage Service**. It demonstrates the arrival, triage and translation journey for A&E patients with language or communication needs.

The prototype is built using the [NHS Prototype Kit](https://github.com/nhsuk/nhsuk-prototype-kit) and [NHS frontend](https://github.com/nhsuk/nhsuk-frontend).

> **Note:** This is a prototype for research and testing purposes only. It does not connect to real systems or store real patient data.

---

## User journeys

### A&E Arrival — Immediate Triage & Translation

Covers the end-to-end flow from patient arrival at A&E through to handover:

1. **Check-in** — Patient arrives; language need is identified at reception
2. **Translation session setup** — Translation mode is selected and a session is started
3. **Symptom capture** — Patient symptoms are recorded with automated translation support
4. **Triage review** — Triage Q&A is completed and a Manchester triage category is suggested
5. **Interpreter escalation** *(optional)* — A human interpreter is requested if needed
6. **Confirm triage** — Triage outcome is confirmed and documented in EPR
7. **Handover** — Patient is handed over with a plain-language summary

---

## Prerequisites

- [Node.js](https://nodejs.org/) `v22.11.0` or `v24.11.0` (see [`.nvmrc`](.nvmrc))
- [npm](https://www.npmjs.com/) (comes bundled with Node.js)

If you use [nvm](https://github.com/nvm-sh/nvm), run the following to use the correct Node version:

```bash
nvm use
```

---

## Getting started

### Running locally

1. **Clone the repository:**

   ```bash
   git clone https://github.com/maihh97/nhs-prototype-ghcp.git
   cd nhs-prototype-ghcp
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the prototype:**

   ```bash
   npm start
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

---

### Running with GitHub Codespaces

This repository is configured to work with [GitHub Codespaces](https://github.com/features/codespaces). To get started:

1. Click the **Code** button on the repository page
2. Select the **Codespaces** tab and click **Create codespace on main**
3. The environment will be set up automatically (`npm install` runs on creation, `npm start` runs on attach)
4. The prototype will open automatically in a browser preview on port `3000`

---

### Running with Gitpod

This repository also supports [Gitpod](https://www.gitpod.io/):

1. Navigate to the repository on GitHub
2. Prefix the URL with `https://gitpod.io/#` (e.g. `https://gitpod.io/#https://github.com/maihh97/nhs-prototype-ghcp`)
3. Gitpod will install dependencies and start the prototype automatically
4. The prototype will open in the Gitpod preview on port `3000`

---

## Repository structure

```
nhs-prototype-ghcp/
├── app/
│   ├── assets/          # CSS (Sass), JavaScript and images
│   ├── data/            # Session data defaults
│   ├── views/
│   │   ├── ae-triage/   # A&E triage journey page templates
│   │   ├── index.html   # Prototype home page
│   │   └── layout.html  # Base layout template
│   ├── config.js        # Service name and port configuration
│   ├── filters.js       # Custom Nunjucks filters
│   ├── locals.js        # Template local variables
│   └── routes.js        # Express route definitions
├── app.js               # Application entry point
├── package.json         # Node.js dependencies and scripts
├── .devcontainer/       # GitHub Codespaces configuration
├── .gitpod.yml          # Gitpod configuration
└── .nvmrc               # Node.js version specification
```

---

## Configuration

The service name and port can be changed in [`app/config.js`](app/config.js):

```js
module.exports = {
  serviceName: 'A&E Translation & Triage Service',
  port: 3000
}
```

---

## License

This project is licensed under the [MIT License](LICENSE).
