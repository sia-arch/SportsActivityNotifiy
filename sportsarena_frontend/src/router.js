import { createRouter, createWebHistory } from 'vue-router';
// import Sports from './components/Sports.vue';
import NewsPage from './components/NewsPage.vue';
import Teams from './components/Teams.vue';
import Contact from './components/Contact.vue';
import LiveScores from './components/LiveScores.vue';
import Home from './components/Home.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home, // Sports component where sports data will be displayed
  },
  {
    path: '/news',
    name: 'NewsPage',
    component: NewsPage, // Sports component where sports data will be displayed
  },
  {
    path: '/live-scores',
    name: 'LiveScores',
    component: LiveScores,
  },
  {
    path: '/teams',
    name: 'Teams',
    component: Teams, // Sports component where sports data will be displayed
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact, // Sports component where sports data will be displayed
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
