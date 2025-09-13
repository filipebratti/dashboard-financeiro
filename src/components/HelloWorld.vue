<template>
  <div class="hello">
    <h1>Dashboard Financeiro</h1>
    <div class="input-group">
      <input v-model="stockSymbol" placeholder="Digite o símbolo da ação (ex: AAPL, MSFT, PETR4.SA)" />
      <button @click="getStock">Buscar dados da ação</button>
    </div>
    <div v-if="loading">Carregando...</div>
    <div v-if="error" style="color: red;">{{ error }}</div>
    <table v-if="stockTable.length" class="stock-table">
      <thead>
        <tr>
          <th>Data</th>
          <th>Preço de Fechamento</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in stockTable" :key="item.date">
          <td>{{ item.date }}</td>
          <td>{{ item.close }}</td>
        </tr>
      </tbody>
    </table>
    <div class="chart-wrapper" v-if="stockTable.length">
      <StockChart :labels="stockTable.map(item => item.date).reverse()"
        :prices="stockTable.map(item => Number(item.close)).reverse()" />
    </div>
  </div>
</template>

<script>
import { fetchStockTimeSeries } from '../services/alphaVantage';
import StockChart from './StockChart';

export default {
  name: 'HelloWorld',
  components: { StockChart },
  data() {
    return {
      stockData: null,
      stockTable: [],
      stockSymbol: 'AAPL',
      loading: false,
      error: null,
    };
  },
  methods: {
    async getStock() {
      this.loading = true;
      this.error = null;
      try {
        this.stockData = await fetchStockTimeSeries(this.stockSymbol);
        const timeSeries = this.stockData['Time Series (Daily)'] || {};
        this.stockTable = Object.entries(timeSeries)
          .slice(0, 10)
          .map(([date, values]) => ({
            date,
            close: values['4. close'],
          }));
      } catch (e) {
        this.error = e.message;
        this.stockTable = [];
      } finally {
        this.loading = false;
      }
    },
    formatJson(value) {
      return JSON.stringify(value, null, 2);
    },
  },
};
</script>

<style scoped>
.hello {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.input-group {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.input-group input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px 0 0 4px;
  font-size: 16px;
}

.input-group button {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s;
}

.input-group button:hover {
  background: #369870;
}

pre {
  background: #222;
  color: #fff;
  padding: 16px;
  border-radius: 4px;
  overflow-x: auto;
}

.stock-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin-top: 32px;
  margin-bottom: 32px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  border-radius: 6px;
  overflow: hidden;
}
.stock-table th, .stock-table td {
  padding: 10px 16px;
}
.stock-table th {
  background: #f3f6f9;
  color: #222;
  font-weight: 600;
  text-align: left;
  border-bottom: 2px solid #e0e6ed;
}
.stock-table td {
  border-bottom: 1px solid #f0f0f0;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.stock-table td:first-child {
  text-align: left;
}
.stock-table tr:last-child td {
  border-bottom: none;
}

.chart-wrapper {
  margin-top: 16px;
}
</style>