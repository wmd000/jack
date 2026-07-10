import { createRouter, createWebHashHistory } from 'vue-router'
import AppLayout from '../components/layout/AppLayout.vue'

const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', redirect: '/home' },
      { path: 'home', name: 'Home', component: () => import('../views/Dashboard.vue'), meta: { title: '首页', breadcrumb: ['首页'] } },

      // 基础数据
      { path: 'base/department', name: 'Department', component: () => import('../views/Base/Department.vue'), meta: { title: '基础数据 / 部门管理', breadcrumb: ['基础数据', '部门管理'] } },
      { path: 'base/role', name: 'Role', component: () => import('../views/Base/Role.vue'), meta: { title: '基础数据 / 角色管理', breadcrumb: ['基础数据', '角色管理'] } },
      { path: 'base/employee', name: 'Employee', component: () => import('../views/Base/Employee.vue'), meta: { title: '基础数据 / 员工管理', breadcrumb: ['基础数据', '员工管理'] } },
      { path: 'base/device', name: 'Device', component: () => import('../views/Base/Device.vue'), meta: { title: '基础数据 / 设备管理', breadcrumb: ['基础数据', '设备管理'] } },

      // 生产
      { path: 'production/style', name: 'StyleLib', component: () => import('../views/Production/StyleLib.vue'), meta: { title: '生产 / 款式库', breadcrumb: ['生产', '款式库'] } },
      { path: 'production/order', name: 'Order', component: () => import('../views/Production/Order.vue'), meta: { title: '生产 / 生产单', breadcrumb: ['生产', '生产单'] } },
      { path: 'production/line-change', name: 'LineChange', component: () => import('../views/Production/LineChange.vue'), meta: { title: '生产 / 产线换款', breadcrumb: ['生产', '产线换款'] } },
      { path: 'production/work-time', name: 'WorkTime', component: () => import('../views/Production/WorkTime.vue'), meta: { title: '生产 / 工作时段', breadcrumb: ['生产', '工作时段'] } },
      { path: 'production/target', name: 'Target', component: () => import('../views/Production/Target.vue'), meta: { title: '生产 / 产量目标', breadcrumb: ['生产', '产量目标'] } },
      { path: 'production/line-detail', name: 'LineDetail', component: () => import('../views/Production/LineDetail.vue'), meta: { title: '缝制1线', breadcrumb: ['首页', '缝制1线'] } },

      // 视频
      { path: 'video/process', name: 'ProcessVideo', component: () => import('../views/Video/ProcessVideo.vue'), meta: { title: '工序视频', breadcrumb: ['视频', '工序视频'] } },
      { path: 'video/warning', name: 'WarningVideo', component: () => import('../views/Video/WarningVideo.vue'), meta: { title: '预警视频', breadcrumb: ['视频', '预警视频'] } },
      { path: 'video/slow-case', name: 'SlowCase', component: () => import('../views/Video/SlowCaseAnalysis.vue'), meta: { title: '慢案例分析', breadcrumb: ['视频', '慢案例分析'] } },

      // AI
      { path: 'ai/record', name: 'AIRecord', component: () => import('../views/AI/AIAnalysisRecord.vue'), meta: { title: 'AI分析记录', breadcrumb: ['AI', 'AI分析记录'] } },
      { path: 'ai/line-balance', name: 'LineBalance', component: () => import('../views/AI/LineBalance.vue'), meta: { title: '线平衡', breadcrumb: ['AI', '线平衡'] } },
      { path: 'ai/backup', name: 'AIBackup', component: () => import('../views/Dashboard.vue'), meta: { title: 'AI分析记录备份', breadcrumb: ['AI', 'AI分析记录备份'] } },

      // 视频类（菜单）
      { path: 'video/library', name: 'VideoLibrary', component: () => import('../views/Video/ProcessVideo.vue'), meta: { title: '工时视频库', breadcrumb: ['视频', '工时视频库'] } },
      { path: 'video/rank', name: 'VideoRank', component: () => import('../views/AI/LineBalance.vue'), meta: { title: '龙虎榜', breadcrumb: ['视频', '龙虎榜'] } },
      { path: 'video/pk', name: 'VideoPK', component: () => import('../views/Dashboard.vue'), meta: { title: '视频PK', breadcrumb: ['视频', '视频PK'] } },
      { path: 'video/improve', name: 'VideoImprove', component: () => import('../views/Video/SlowCaseAnalysis.vue'), meta: { title: '改善建议', breadcrumb: ['视频', '改善建议'] } },

      // 报表
      { path: 'report/time', name: 'ReportTime', component: () => import('../views/AI/AIAnalysisRecord.vue'), meta: { title: '员工工时报表', breadcrumb: ['报表', '员工工时报表'] } },
      { path: 'report/skill', name: 'ReportSkill', component: () => import('../views/Dashboard.vue'), meta: { title: '员工技能', breadcrumb: ['报表', '员工技能'] } },
      { path: 'report/process', name: 'ReportProcess', component: () => import('../views/Dashboard.vue'), meta: { title: '工序产量工时', breadcrumb: ['报表', '工序产量工时'] } },
      { path: 'report/ai', name: 'ReportAI', component: () => import('../views/Report/AIReport.vue'), meta: { title: 'AI报表', breadcrumb: ['报表', 'AI报表'] } },
      { path: 'report/ai-detail/:id', name: 'ReportAIDetail', component: () => import('../views/Report/AIReportDetail.vue'), meta: { title: 'AI日报详情', breadcrumb: ['报表', 'AI报表', 'AI日报详情'] } },
      { path: 'report/mid', name: 'ReportMid', component: () => import('../views/Dashboard.vue'), meta: { title: '产中报表', breadcrumb: ['报表', '产中报表'] } },

      // 设置
      { path: 'settings/notify', name: 'SettingsNotify', component: () => import('../views/Settings/NotifySettings.vue'), meta: { title: '消息通知设置', breadcrumb: ['设置', '消息通知设置'] } },
      { path: 'settings/log', name: 'SettingsLog', component: () => import('../views/Settings/NotifyLog.vue'), meta: { title: '消息通知日志', breadcrumb: ['设置', '消息通知日志'] } },

      // 消息通知预览（短信和邮箱）
      { path: 'notify-preview/sms', name: 'NotifyPreviewSms', component: () => import('../views/NotifyPreview/SmsPreview.vue'), meta: { title: '短信通知预览', breadcrumb: ['消息通知短信和邮箱', '短信通知'] } },
      { path: 'notify-preview/email', name: 'NotifyPreviewEmail', component: () => import('../views/NotifyPreview/EmailPreview.vue'), meta: { title: '邮件通知预览', breadcrumb: ['消息通知短信和邮箱', '邮件通知'] } }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
