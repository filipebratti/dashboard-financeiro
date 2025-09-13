const API_KEY = 'YUDZUGORU89QGLSY';
const BASE_URL = 'https://www.alphavantage.co/query';

export async function fetchStockTimeSeries(symbol) {
    const url = `${BASE_URL}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Erro ao buscar dados de Alpha Vantage');
    }
    const data = await response.json();
    return data;
}

