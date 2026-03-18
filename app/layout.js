import './globals.css';

export const metadata = {
  title: '在线你画我猜 - Gemini 猜图',
  description: '玩家画图，AI 猜内容',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
