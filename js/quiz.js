// Alpine component for the GM Domains quiz.
// Registered via the canonical `Alpine.data()` API on `alpine:init`.

document.addEventListener('alpine:init', () => {
  Alpine.data('quiz', () => ({
    domains: window.QUIZ_DOMAINS,
    emojis: window.QUIZ_EMOJIS,
    rankings: window.QUIZ_RANKINGS,
    questions: window.QUIZ_QUESTIONS,

    index: 0,
    answers: [],
    finished: false,
    scores: {},
    sortable: null,
    chart: null,

    init() {
      this.loadQuestion();
      this.$watch('index', () => this.loadQuestion());
      this.$watch('finished', (v) => { if (v) this.$nextTick(() => this.drawChart()); });
    },

    shuffle(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },

    loadQuestion() {
      const saved = this.answers[this.index];
      const q = this.questions[this.index];
      let order;
      if (saved) {
        order = saved.map(domain => ({ domain, text: q.a[domain] }));
      } else {
        order = this.shuffle(this.domains.map(d => ({ domain: d, text: q.a[d] })));
      }
      this.$nextTick(() => this.renderList(order));
    },

    renderList(order) {
      const ul = this.$refs.list;
      if (!ul) return;
      ul.innerHTML = '';
      order.forEach(item => {
        const li = document.createElement('li');
        li.className = 'answer';
        li.dataset.domain = item.domain;

        const rank = document.createElement('div');
        rank.className = 'rank';
        rank.textContent = this.emojis[item.domain];

        const text = document.createElement('div');
        text.className = 'answer-text';
        text.textContent = item.text;

        li.appendChild(rank);
        li.appendChild(text);
        ul.appendChild(li);
      });
      this.initSortable();
    },

    initSortable() {
      if (this.sortable) this.sortable.destroy();
      if (!this.$refs.list) return;
      this.sortable = Sortable.create(this.$refs.list, { animation: 150 });
    },

    saveCurrent() {
      if (!this.$refs.list) return;
      this.answers[this.index] = Array.from(this.$refs.list.children).map(el => el.dataset.domain);
    },

    next() {
      this.saveCurrent();
      if (this.index === this.questions.length - 1) {
        this.computeScores();
        this.finished = true;
      } else {
        this.index++;
      }
    },

    prev() {
      this.saveCurrent();
      if (this.index > 0) this.index--;
    },

    computeScores() {
      const totals = {};
      this.domains.forEach(d => totals[d] = 0);
      this.answers.forEach(order => {
        order.forEach((domain, i) => {
          totals[domain] += this.rankings[i];
        });
      });
      this.scores = totals;
    },

    drawChart() {
      if (this.chart) this.chart.destroy();
      const ctx = this.$refs.chart.getContext('2d');
      this.chart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: this.domains.map(d => `${this.emojis[d]} ${d}`),
          datasets: [{
            label: 'Your GM Profile',
            data: this.domains.map(d => this.scores[d]),
            backgroundColor: 'rgba(233, 69, 96, 0.25)',
            borderColor: 'rgba(233, 69, 96, 1)',
            borderWidth: 2,
            pointBackgroundColor: 'rgba(233, 69, 96, 1)',
            pointRadius: 4,
          }]
        },
        options: {
          responsive: true,
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { color: '#9a9ab0', backdropColor: 'transparent', stepSize: 25 },
              grid: { color: '#3a3a5c' },
              angleLines: { color: '#3a3a5c' },
              pointLabels: { color: '#eaeaea', font: { size: 13 } }
            }
          },
          plugins: { legend: { labels: { color: '#eaeaea' } } }
        }
      });
    },

    restart() {
      this.index = 0;
      this.answers = [];
      this.scores = {};
      this.finished = false;
      this.loadQuestion();
    }
  }));
});
