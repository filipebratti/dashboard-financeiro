<template>
  <div>
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script>
import { Line } from 'vue-chartjs';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

export default {
  name: 'StockChart',
  components: { Line },
  props: {
    labels: Array,   // datas
    prices: Array,   // preços de fechamento
  },
  computed: {
    chartData() {
      return {
        labels: this.labels,
        datasets: [
          {
            label: 'Preço de Fechamento',
            data: this.prices,
            borderColor: '#42b983',
            backgroundColor: 'rgba(66,185,131,0.1)',
            fill: true,
            tension: 0.2,
          },
        ],
      };
    },
    chartOptions() {
      return {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: { title: { display: true, text: 'Data' } },
          y: { title: { display: true, text: 'Preço (USD)' } },
        },
      };
    },
  },
};
</script>