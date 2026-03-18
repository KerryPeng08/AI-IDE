# 在线你画我猜 (Next.js + Gemini API)

一个最小可运行的在线你画我猜示例：

- 前端：Next.js 画布作画
- 后端：`/api/guess` 路由调用 Gemini API
- AI 调用方式：纯 HTTP `fetch`，不使用任何 Gemini SDK

## 1. 安装依赖

```bash
npm install
```

## 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`：

```bash
GEMINI_API_KEY=你的真实APIKey
```

## 3. 启动开发服务器

```bash
npm run dev
```

打开 `http://localhost:3000`

## Gemini API 调用说明

后端在 `app/api/guess/route.js` 中直接调用：

- URL: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- Method: `POST`
- Header: `Content-Type: application/json`
- 鉴权: Query 参数 `?key=GEMINI_API_KEY`
- 图片: `inline_data.data` 传 base64

未使用任何 SDK，仅使用 `fetch` 直连 HTTP API。
