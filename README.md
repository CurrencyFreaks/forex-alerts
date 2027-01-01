# Exchange rate movement dashboard

An Express app that compares the latest exchange rates with yesterday's and shows how far each currency moved. Search 1000+ currencies, pick the ones you want and export them to CSV. Rates come from the [CurrencyFreaks API](https://currencyfreaks.com/documentation).

## Run it

You need Node.js 20 or later and a CurrencyFreaks API key ([sign up](https://currencyfreaks.com/signup)). The historical rates need the Starter plan or above.

Create a `.env` file:

```
CURRENCYFREAKS_API_KEY=your_api_key
```

Then start the app and open http://localhost:3000:

```bash
npm install
npm start
```

The key stays on the server and never reaches the browser.

Step-by-step guide: [Forex alerts automation with Node.js](https://currencyfreaks.com/blog/Forex-Alerts-Automation)

More runnable examples, in more languages: [currencyfreaks-examples](https://github.com/CurrencyFreaks/currencyfreaks-examples)
