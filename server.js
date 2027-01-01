import 'dotenv/config';
import express from 'express';
import axios from 'axios';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// --- CONFIGURATION ---
const API_KEY = process.env.CURRENCYFREAKS_API_KEY; // Loaded from the .env file
const headers = { 'X-apikey': API_KEY };

app.use(express.static('public'));

// Endpoint to get the list of 1000+ currency names
app.get('/api/symbols', async (req, res) => {
    try {
        const response = await axios.get('https://api.currencyfreaks.com/v2.0/currency-symbols');
        res.json(response.data.currencySymbols);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch symbols" });
    }
});

// Step 3: Location/Query Handling - Dynamic Forex Data
app.get('/api/forex-data', async (req, res) => {
    // Get symbols from the browser request, default to a few if empty
    const requestedSymbols = req.query.symbols || "PKR,USD,EUR,GBP,JPY,BTC";
    
    try {
        // 1. Get Latest Rates
        const latestRes = await axios.get('https://api.currencyfreaks.com/v2.0/rates/latest', {
            params: { symbols: requestedSymbols },
            headers
        });

        // 2. Get Historical Rates (24h ago)
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const dateStr = yesterday.toISOString().split('T')[0];
        const histRes = await axios.get('https://api.currencyfreaks.com/v2.0/rates/historical', {
            params: { date: dateStr, symbols: requestedSymbols },
            headers
        });

        // 3. Get Full Names from Symbols Endpoint
        const symRes = await axios.get('https://api.currencyfreaks.com/v2.0/currency-symbols');
        const fullNames = symRes.data.currencySymbols;

        // Step 5: Data Parsing - Combine everything
        const ratesToday = latestRes.data.rates;
        const ratesYesterday = histRes.data.rates;

        const report = Object.keys(ratesToday).map(symbol => {
            const current = parseFloat(ratesToday[symbol]);
            const prev = parseFloat(ratesYesterday[symbol]);
            const change = prev ? ((current - prev) / prev * 100).toFixed(3) : "0.000";

            return {
                symbol,
                fullName: fullNames[symbol] || "Unknown",
                rate: current < 0.1 ? current.toFixed(6) : current.toFixed(4),
                change: change,
                trend: parseFloat(change) >= 0 ? 'bullish' : 'bearish',
                updated: latestRes.data.date
            };
        });

        res.json(report);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: "API connection failed. Check your API Key." });
    }
});

app.listen(3000, () => console.log(`🚀 Forex Pulse Pro: http://localhost:3000`));