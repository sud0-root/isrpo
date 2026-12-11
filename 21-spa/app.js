const { createApp } = Vue;

const VALID_ROUTES = ['/', '/tours', '/about', '/contacts'];

function getHashRoute() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') {
    return '/';
  }
  return VALID_ROUTES.includes(raw) ? raw : '/';
}

createApp({
  data() {
    return {
      currentRoute: getHashRoute(),
      tours: [
        {
          id: 1,
          title: 'Байкал',
          duration: '6 дней',
          description: 'Остров Ольхон, Малое Море и прогулка по льду.',
          price: '58 400 руб.'
        },
        {
          id: 2,
          title: 'Горный Алтай',
          duration: '7 дней',
          description: 'Чуйский тракт, перевалы и Гейзерное озеро.',
          price: '64 900 руб.'
        },
        {
          id: 3,
          title: 'Карелия и Кижи',
          duration: '4 дня',
          description: 'Каньон Рускеала, водопад Кивач и остров Кижи.',
          price: '31 200 руб.'
        },
        {
          id: 4,
          title: 'Камчатка',
          duration: '8 дней',
          description: 'Авачинский перевал, бухта и горячие источники.',
          price: '96 000 руб.'
        },
        {
          id: 5,
          title: 'Калининград',
          duration: '5 дней',
          description: 'Светлогорск, Зеленоградск и Куршская коса.',
          price: '39 500 руб.'
        },
        {
          id: 6,
          title: 'Золотое кольцо',
          duration: '4 дня',
          description: 'Суздаль, Владимир, Ярославль и Ростов.',
          price: '27 800 руб.'
        }
      ],
      form: {
        name: '',
        email: '',
        message: ''
      },
      formError: '',
      formSuccess: ''
    };
  },
  mounted() {
    window.addEventListener('hashchange', this.syncRoute);
  },
  unmounted() {
    window.removeEventListener('hashchange', this.syncRoute);
  },
  methods: {
    syncRoute() {
      this.currentRoute = getHashRoute();
    },
    selectTour(title) {
      this.form.message = 'Интересует направление: ' + title;
      this.formSuccess = '';
      this.formError = '';
    },
    submitContact() {
      this.formError = '';
      this.formSuccess = '';

      if (this.form.name.length < 2) {
        this.formError = 'Укажите имя (минимум 2 символа).';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) {
        this.formError = 'Введите корректный адрес электронной почты.';
        return;
      }
      if (this.form.message.length < 5) {
        this.formError = 'Напишите сообщение длиной не менее 5 символов.';
        return;
      }

      this.formSuccess = 'Заявка отправлена, ответ придёт на ' + this.form.email + '.';
      this.form.name = '';
      this.form.email = '';
      this.form.message = '';
    }
  }
}).mount('#app');
