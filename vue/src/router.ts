import { createRouter, createWebHashHistory, type RouterHistory } from 'vue-router';
import { currentUser, identityService } from '@/services/identity';
import { accessGate, unlockDestination } from '@/lib/access';
import { canEditProject, canUseAccount, currentMember, isTeamAdmin, isTeamMember } from '@/services/team';

export function createAppRouter(history: RouterHistory = createWebHashHistory(), gate = accessGate) {
  const router = createRouter({
    history,
    scrollBehavior: () => ({ top: 0 }),
    routes: [
      { path: '/auth', name: 'auth', component: () => import('./pages/Auth.vue') },
      {
        path: '/legacy/projects/:id',
        component: () => import('./pages/LegacyProjectDetail.vue'),
        meta: { immersive: true },
      },
      {
        path: '/roxy-browser-demo',
        name: 'roxy-browser-demo',
        component: () => import('./pages/RoxyBrowserDemo.vue'),
      },
      {
        path: '/roxy-website-demo-1',
        name: 'roxy-website-original',
        component: () => import('./pages/RoxyWebsiteOriginal.vue'),
      },
      {
        path: '/roxy-website-demo',
        name: 'roxy-website-demo',
        component: () => import('./pages/RoxyWebsiteDemo.vue'),
      },
      { path: '/roxy', component: () => import('./pages/Accounts.vue'), meta: { wide: true } },
      { path: '/unlock', name: 'unlock', component: () => import('./pages/Unlock.vue') },
      { path: '/', component: () => import('./pages/Dashboard.vue'), meta: { wide: true } },
      {
        path: '/inspiration',
        component: () => import('./pages/Inspiration.vue'),
        meta: { wide: true },
      },
      { path: '/notes', component: () => import('./pages/Notes.vue'), meta: { wide: true } },
      { path: '/create', component: () => import('./pages/Create.vue'), meta: { wide: true } },
      { path: '/trends', component: () => import('./pages/Trends.vue'), meta: { wide: true } },
      { path: '/accounts/:id', component: () => import('./pages/AccountDetail.vue'), meta: { wide: true } },
      { path: '/accounts', component: () => import('./pages/TKAccounts.vue'), meta: { wide: true } },
      { path: '/analytics', component: () => import('./pages/Analytics.vue'), meta: { wide: true } },
      { path: '/tasks', component: () => import('./pages/Tasks.vue') },
      { path: '/tasks/new', component: () => import('./pages/NewTask.vue') },
      { path: '/projects', component: () => import('./pages/Projects.vue') },
      {
        path: '/projects/new',
        component: () => import('./pages/NewProject.vue'),
      },
      {
        path: '/projects/:id',
        component: () => import('./pages/ProjectDetail.vue'),
        meta: { immersive: true },
      },
      {
        path: '/assets',
        component: () => import('./pages/Assets.vue'),
        meta: { immersive: true },
      },
      { path: '/settings', component: () => import('./pages/Settings.vue') },
      { path: '/team', component: () => import('./pages/Team.vue'), meta: { wide: true } },
      { path: '/trash', component: () => import('./pages/Trash.vue') },
      { path: '/me', component: () => import('./pages/Profile.vue'), meta: { wide: true } },
      { path: '/purchase', component: () => import('./pages/Purchase.vue'), meta: { wide: true } },
      { path: '/promotion', component: () => import('./pages/Promotion.vue'), meta: { wide: true } },
      {
        path: '/:pathMatch(.*)*',
        component: () => import('./pages/Dashboard.vue'),
        meta: { wide: true },
      },
    ],
  });
  router.beforeEach((to) => {
    // The marketing page is public; workspace and account routes retain their access gate.
    if (to.name === 'roxy-website-demo' || to.name === 'roxy-website-original') return true;
    if (to.name === 'unlock') {
      return gate.isUnlocked() ? { path: unlockDestination(to.query.redirect), replace: true } : true;
    }
    if (!gate.isUnlocked()) return { name: 'unlock', query: { redirect: to.fullPath }, replace: true };
    if (isTeamMember.value && !currentMember.value) {
      identityService.logout();
      return { name: 'auth', replace: true };
    }
    if (!currentUser.value && to.name !== 'auth')
      return { name: 'auth', query: { redirect: to.fullPath }, replace: true };
    if (currentUser.value && to.name === 'auth' && to.query.mode !== 'register' && to.query.mode !== 'login')
      return { path: unlockDestination(to.query.redirect), replace: true };
    if (to.path === '/purchase' && isTeamMember.value) return { path: '/', replace: true };
    if (to.path === '/projects/new' && !isTeamAdmin.value) return { path: '/', replace: true };
    if (to.path.startsWith('/projects/') && to.params.id && !canEditProject(String(to.params.id)))
      return { path: '/', replace: true };
    if (to.path.startsWith('/accounts/') && to.params.id && !canUseAccount(String(to.params.id)))
      return { path: '/accounts', replace: true };
    return true;
  });
  return router;
}

export const router = createAppRouter();
