# Class-activity-2

Web Programming class activity: a **React** app with a login, a menu and **5 pages**.

## What the assignment asks for

| Requirement | Where | Page made by |
|-------------|-------|--------------|
| Login page: user authentication interface | `src/app/Login.jsx` (simulated, see [Limits](#limits)) | Joel Paredes |
| Dashboard page: navigation and information | `src/pages/Dashboard.jsx` | Joel Paredes |
| Sum page: sum of two numbers | `src/pages/Sum.jsx` | Joel Paredes |
| Third-party API page: data from an external API | `src/pages/Characters.jsx` | Julián Guevara |
| Calculator page: basic arithmetic operations | `src/pages/Calculator.jsx` | Steven Morales |
| Form page: input fields, validation and submission | `src/pages/Form.jsx` | Jhon Avila |

## Run

You need [Node.js](https://nodejs.org) 22.12 or later.

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (http://localhost:5173 by default). Any non-empty username and password work on the login screen.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Starts the app in development mode |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run lint` | Checks the code with oxlint |
| `npm test` | Tests the calls to the Rick and Morty API, without the network |

## Flow

```
Login ──► Menu ──► 1. Dashboard
            ▲      2. Sum
            │      3. Calculator
            │      4. Form
            │      5. Rick and Morty
            └────── "← Back to menu"
```

## Libraries

| Library | Used for |
|---------|----------|
| React 19 | Components and state (`useState`, `useReducer`, `useEffect`, `useRef`) |
| React Hook Form | Form state for Login, Sum and Form (`useForm`, `useWatch`) |
| Zod | Validation rules (schemas in `src/schemas/`, connected with `zodResolver`) |

No router is used: navigation is simulated with React state (see below).

## Project structure

```
src/
├── main.jsx                 Entry point: renders <App /> and loads the styles
├── index.css                All styles, ordered: palette → base → shared components → pages
│
├── app/                     App shell (not pages): sign in, menu and navigation
│   ├── App.jsx              Keeps the signed-in user, the open screen and the activity in state
│   ├── Login.jsx            Sign-in screen (React Hook Form + Zod)
│   ├── Menu.jsx             One button per page in screens.js
│   └── screens.js           List of the 5 pages: id, menu label and component
│
├── pages/                   The 5 pages of the activity
│   ├── Dashboard.jsx        1. Summary of what the user did in the other pages
│   ├── Sum.jsx              2. Adds two numbers, shows the last 3 sums
│   ├── Calculator.jsx       3. Calculator drawn from a list of keys
│   ├── Form.jsx             4. Registration form
│   └── Characters.jsx       5. Rick and Morty character search
│
├── components/              Reusable pieces (no page-specific logic)
│   ├── Card.jsx             Centered white card with a title (every screen except Rick and Morty)
│   ├── Button.jsx           Button with 'primary' and 'light' variants
│   ├── BackButton.jsx       "← Back to menu" button used by every page
│   ├── Field.jsx            Label + input/select/textarea + error, connected to React Hook Form
│   ├── ErrorMessage.jsx     Error text; renders nothing when there is no error
│   └── characters/          Pieces of the Rick and Morty page
│       ├── CharacterResults.jsx   One search: its total, its pages and the selected character
│       ├── CharacterList.jsx      Loading / error / empty / list for one page
│       ├── CharacterCard.jsx      One character in the list
│       ├── CharacterDetail.jsx    Modal with the character details
│       └── Pagination.jsx         Previous / Next buttons
│
├── hooks/                   Custom hooks (reusable logic with state)
│   ├── useDebounce.js       Waits until the user stops typing
│   └── useCharacters.js     Loads characters and returns { data, error, loading, retry }
│
├── services/
│   ├── rickAndMortyApi.js   The only place that calls the external API
│   ├── rickAndMortyApi.test.js  Its tests: npm test
│   └── formService.js       Simulates sending the registration form
│
├── schemas/                 Zod validation rules, one file per form
│   ├── loginSchema.js
│   ├── sumSchema.js
│   └── formSchema.js
│
└── utils/                   Pure functions (no React), easy to test
    ├── formatNumber.js      Fixes floating point results (0.1 + 0.2 → 0.3)
    └── calculator.js        Calculator reducer: every key press returns a new state
```
  
  
### Why it is organized this way

- **One responsibility per file**: pages draw the screen, hooks hold logic with state, services send and receive data, schemas validate, utils do calculations.
- **No duplicated components**: `Button` and `BackButton` are shared by every page, `Card` by every screen except Rick and Morty (it needs the full width), and `Field` by the three forms (Login, Sum and Form).
- **Data-driven UI**: the menu is drawn from `screens.js` and the calculator keys from a `KEYS` list, so there are no repeated blocks of JSX.
- **Maintainability**: to add a page, create it in `src/pages/` and add one line to `src/app/screens.js`; to change a validation rule, edit only its schema; to change a color, edit only the palette.

## Key concepts

### Simulated navigation (no router)

`src/app/App.jsx` keeps three pieces of state:

- `user`: `null` until someone signs in.
- `screenId`: `null` means the menu; otherwise the `id` of a page from `screens.js`.
- `activity`: what the user did, newest first. Pages add to it with `onActivity(text)` and the Dashboard shows it. It is kept in `App` because a page loses its own state when it closes.

Pages receive callbacks as props (`onBack`, `onOpen`, `onLogout`, `onActivity`) and call them to change the screen. The URL never changes.

### Conditional rendering

| Pattern | Where | What it decides |
|---------|-------|-----------------|
| Early `return` | `App.jsx` | Login if there is no user, Menu if no page is open, otherwise the open page |
| Early `return` | `CharacterList.jsx` | Loading, error, "no results" or the list of characters |
| Component that returns `null` | `ErrorMessage.jsx` | Shows the error only when there is a message |
| Ternary `? :` | `Dashboard.jsx` | The recent activity, or a message when there is none |
| Ternary `? :` | `Form.jsx` | The form, or the summary after submitting |
| Ternary `? :` | `Sum.jsx` | "Result" and 0, or the last operation and its total |
| `&&` | `Sum.jsx`, `CharacterResults.jsx` | The history only when there are sums; the page buttons only when there are characters, and the detail only when one is selected |

### Forms: React Hook Form + Zod

Every form follows the same steps:

1. The rules live in a Zod schema (`src/schemas/`).
2. `useForm({ resolver: zodResolver(schema) })` connects the schema to the form.
3. `Field` connects each control by its `name`; radio and checkbox use `register` directly.
4. `handleSubmit(onValid)` runs `onValid` only when the data passes the schema.
5. Errors come from `formState.errors` and are shown with `Field` / `ErrorMessage`. `aria-describedby` links each error to its control, so a screen reader reads them together.

### Shared color palette

Colors are defined once as CSS variables in `:root` (`src/index.css`). New styles use `var(--primary)`, `var(--surface)`, `var(--text-muted)`, etc. instead of fixed colors, so every page looks the same.

## The 5 pages

### 1. Dashboard

- One tile per page with how many sums, calculations, submitted forms and viewed characters there are; clicking a tile opens that page.
- Shows the last 5 actions. Signing in again starts with an empty dashboard.

![Dashboard page](docs/screenshots/dashboard.png)

### 2. Sum

- Two number inputs validated with Zod (empty or invalid numbers show an error under the input).
- Enter or **Add** shows the operation and the result; **Clear** empties the form.
- Keeps the last 3 sums.
- Uses `formatNumber`, so `0.1 + 0.2` shows `0.3`.

![Sum page](docs/screenshots/sum.png)

### 3. Calculator

Layout based on the class sketch:

```
[Reset] [ - ] [ x ] [DEL]
[  7  ] [ 8 ] [ 9 ] [ / ]
[  4  ] [ 5 ] [ 6 ] [ + ]
[  1  ] [ 2 ] [ 3 ] [   ]
[ 00  ] [ 0 ] [ . ] [ = ]
```

- The state is handled by `useReducer` with `calculatorReducer` (`src/utils/calculator.js`). Each key sends an action such as `{ type: 'digit', value: '7' }`.
- Chains operations (`1 + 2 x 4 =` → 12) and shows `Error` when dividing by 0.

![Calculator page](docs/screenshots/calculator.png)

### 4. Form

Registration form built with **React Hook Form** and validated with a **Zod** schema.

| Field | Control | Validation |
|-------|---------|------------|
| Account type | Radio buttons | Required |
| Terms and conditions | Checkbox | Must be checked |
| Password | Password input | Required, 8+ characters, at least one letter and one number |
| Full name | Text input | 3–50 characters: letters of any language, spaces, dots, hyphens and apostrophes |
| Subject | Select | Required |
| Comments | Textarea | 10–300 characters (live counter); spaces at the start and the end do not count |

- Errors are shown under each field after it is touched or when pressing **Submit**.
- **Submit** sends the data with `submitForm` (`src/services/formService.js`), which simulates a server, and then shows a summary. The password never leaves the form: it is not in the summary or in the Dashboard.
- Without an internet connection the form says that it could not be sent and keeps what the user wrote.
- **Clear** empties the form and puts the cursor back at the start. It is off while the form is being sent.

| Errors | After submitting |
|--------|------------------|
| ![Form page with an error under each field](docs/screenshots/form-errors.png) | ![Summary of the submitted form](docs/screenshots/form-submitted.png) |

### 5. Rick and Morty

Character search using the public [Rick and Morty API](https://rickandmortyapi.com).

- Search by name; `useDebounce` waits 500 milliseconds after you stop typing.
- `useCharacters` loads the data and cancels old requests when the search changes.
- Previous / Next pages; a new search starts again on page 1. The buttons stay when a page fails, so you can go back.
- When the API fails or does not answer in 10 seconds, the page says so and offers **Try again**.
- Click a character to open a modal with status, species, origin, last location and number of episodes. **Close**, Escape or a click outside close it, and the focus goes back to the character.

![Rick and Morty page with the search "morty"](docs/screenshots/characters.png)

## How to check it

| Page | Try this | Expected |
|------|----------|----------|
| Login | Press **Sign in** with the fields empty | An error under each field |
| Sum | `0.1` + `0.2` | `0.3` |
| Calculator | `1 + 2 x 4 =` | `12` |
| Calculator | `5 / 0 =` | `Error` |
| Form | Press **Submit** with the form empty | Six errors |
| Form | Name `12345` | "Use only letters, spaces, hyphens and apostrophes" |
| Form | Fill it in and turn on **Offline** in the Network tab of the browser | The form cannot be sent and keeps the data |
| Rick and Morty | Search `morty`, then a name that does not exist | A list of characters, then "No results" |
| Rick and Morty | Turn on **Offline** in the Network tab and press **Next**; then turn it off and press **Try again** | An error with the page buttons still there, then the characters |
| Dashboard | Open it after using the other pages | The counters and the recent activity |

On 2026-12-29 these pages were checked in Microsoft Edge at 1100 and 375 pixels wide, with an automatic accessibility check (axe, WCAG 2.1 AA) and no problems found.

## Limits

- The login is simulated: it accepts any username and password, and there is no user database.
- The form is not saved on a server. All the data is lost when the page is reloaded.
- The Rick and Morty page needs an internet connection. The API blocks the browser for 10 seconds after about 40 requests, and each page of characters asks for 20 pictures, so going through three pages quickly shows the error.
