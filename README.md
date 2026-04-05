# Finance Dashboard (React)

A frontend-only finance dashboard: balance summary, monthly trend chart, category spending breakdown, automatic insights, a searchable/filterable/sortable transaction list, Viewer vs Admin roles, `localStorage` persistence, and CSV/JSON export.

## Run the project

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

Production URL:
https://finance-dashboard-aisyah.netlify.app/

## Main features

- **Overview:** Total balance, total income, and total expense cards (USD).
- **Time chart:** Monthly bars for income, expenses, and net balance (last 6 months).
- **Category chart:** Horizontal bars for expense share by category.
- **Transactions:** Responsive table; search; filter by type and category; sort by date or amount.
- **Roles:** **Viewer** is read-only; **Admin** can add and edit transactions (modal form).
- **Insights:** Top spending category, this month vs last month expenses, largest single expense.
- **Persistence:** All transactions are stored under the `localStorage` key `finance-dashboard-transactions-usd`. If the key is missing, default sample data is loaded; a saved empty array stays empty until you add data.
- **Export:** Download all transactions as CSV or JSON (client-side only).

## Technical approach

- **React** + **Vite**, no styling or chart libraries.
- **Plain CSS** per component plus shared tokens in `src/styles/`.
- **Local state** (`useState`, `useMemo`, `useEffect`) without Redux.
- **Pure helpers** for aggregates, filters, sorting, and insights in `src/utils/transactionUtils.js`.

## Folder structure

```
src/
  App.jsx
  App.css
  main.jsx
  data/
    dummyData.js
  utils/
    storage.js
    exportData.js
    transactionUtils.js
  styles/
    variables.css
    global.css
    panel.css
    buttons.css
  components/
    Header/
    Dashboard/
    Insights/
    Transactions/
    common/
```

## Resetting data

- Remove the `finance-dashboard-transactions-usd` key in Local Storage and refresh to load the **default sample data** again (same as a first visit).
- If an empty array `[]` is stored, the list stays empty until new transactions are added.
