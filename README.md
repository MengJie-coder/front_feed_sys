# 短视频信息流 MVP 前端

React + Vite 实现的抖音网页版风格 MVP V1.0 前端基础工程。

## 功能范围

- 首页竖屏沉浸式信息流
- 鼠标滚轮上下切换视频
- 右侧功能栏与底部文案栏
- 默认静音自动播放、点击暂停、预加载下一条
- 基础路由：首页、登录页、个人中心
- 预留统一请求封装与视频列表接口

## 启动

```bash
npm install
npm run dev
```

如需联调后端，请复制 `.env.example` 为 `.env.local` 并配置接口地址。

## 后端接口约定

首页当前请求 `GET /api/videos/feed?cursor=&limit=10`。

接口层会兼容常见分页包装，例如：

```json
{
  "data": {
    "list": [],
    "nextCursor": "next-page-token"
  }
}
```

视频条目的字段会在 `src/services/videoService.js` 中做归一化，页面组件不直接依赖后端原始结构。
