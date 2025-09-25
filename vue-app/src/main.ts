import './public-path';
import './style.css';
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

let instance: any = null;

function render(props: any = {}) {
  const { container } = props;
  instance = createApp(App);
  instance.use(router);
  instance.mount(container ? container.querySelector('#app') : '#app');
}

// 独立运行时
if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

// 子应用生命周期
export async function bootstrap() {
  console.log('[vue-app] 开始初始化');
}

export async function mount(props: any) {
  console.log('[vue-app] 挂载到主应用', props);
  render(props);
}

export async function unmount() {
  console.log('[vue-app] 从主应用卸载');
  instance.unmount();
  instance = null;
}