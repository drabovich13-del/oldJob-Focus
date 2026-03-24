import { createRouter, createWebHistory } from 'vue-router';
import Realtime from '@/components/Realtime.vue';
import Machinecard from '@/components/Machinecard.vue';
import Report from '@/components/Report.vue';
import Settings from '@/components/Settings.vue';
import jurnal from '@/components/jurnal.vue';
import settingsPanel from '@/components/settingsPanel.vue';
import SettingsStr from '@/components/SettingsStr.vue';
import LineChart from '@/components/LineChart.vue';
import { path } from 'd3';
import DataTable from '@/components/DataTable.vue';
import deviceList from '@/components/deviceList.vue';
import deviceNew from '@/components/deviceNew.vue';
import Tablee from '@/components/Tablee.vue';
const routes = [
  {
    path: '/Realtime',
    name: 'Realtime',
    component: Realtime,
  },
  {
    path: '/Tablee',
    name: 'Tablee',
    component: Tablee,
  },
  {
    path: '/deviceList',
    name: 'deviceList',
    component: deviceList,
  },
  {
    path: '/deviceNew',
    name: 'deviceNew',
    component: deviceNew,
  },
  {
    path: '/Linechart',
    name: 'Linechart',
    component: LineChart,
  },
  {
    path: '/DataTable',
    name: 'DataTable',
    component: DataTable,
  },
  
  {
    path: '/SettingsStr',
    name: 'SettingsStr',
    component: SettingsStr,
  },
  {
    path: '/Machinecard',
    name: 'Machinecard',
    component: Machinecard,
  },
  {
    path: '/Report',
    name: 'Report',
    component: Report,
  },
  {
    path: '/Settings',
    name: 'Settings',
    component: Settings,
  },
  {
    path: '/jurnal',
    name: 'jurnal',
    component: jurnal,
  },
  {
    path: '/settingsPanel',
    name: 'settingsPanel',
    component: settingsPanel,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
