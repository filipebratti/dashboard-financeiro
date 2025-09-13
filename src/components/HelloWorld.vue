<template>
  <div class="hello">
    <h1>Dashboard Financeiro</h1>
    <button @click="getStock">Buscar dados da Apple (AAPL)</button>
    <div v-if="loading">Carregando...</div>
    <div v-if="error" style="color: red;">{{ error }}</div>
    <pre v-if="stockData">{{ formatJson(stockData) }}</pre>
  </div>
</template>

<script>
import { fetchStockTimeSeries } from '../services/alphaVantage';

export default {
  name: 'HelloWorld',
  data() {
    return {
      stockData: null,
      loading: false,
      error: null,
    };
  },
  methods: {
    async getStock() {
      this.loading = true;
      this.error = null;
      try {
        this.stockData = await fetchStockTimeSeries('AAPL');
      } catch (e) {
        this.error = e.message;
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
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
button {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 16px;
}
button:hover {
  background: #369870;
}
pre {
  background: #222;
  color: #fff;
  padding: 16px;
  border-radius: 4px;
  overflow-x: auto;
}
</style>