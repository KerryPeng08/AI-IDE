// 预设的猜测词库（常见手绘图案）
const GUESS_WORDS = [
  '猫',
  '狗',
  '房子',
  '树',
  '汽车',
  '太阳',
  '花',
  '鸟',
  '鱼',
  '星星',
  '月亮',
  '心',
  '苹果',
  '香蕉',
  '船',
  '书',
  '杯子',
  '门',
  '眼睛',
  '脸',
  '灯',
  '山',
  '彩虹',
  '笑脸',
  '雨伞',
];

export async function POST(request) {
  try {
    const body = await request.json();
    const imageDataUrl = body?.imageDataUrl;

    if (!imageDataUrl || !imageDataUrl.startsWith('data:image/')) {
      return Response.json({ error: 'Invalid image data' }, { status: 400 });
    }

    // 模拟模式：从预设词库中随机选择一个猜测
    const randomIndex = Math.floor(Math.random() * GUESS_WORDS.length);
    const guess = GUESS_WORDS[randomIndex];

    // 模拟 API 延迟，让体验更真实
    await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));

    return Response.json({ guess });
  } catch (error) {
    return Response.json(
      { error: `Service error: ${error?.message || 'unknown error'}` },
      { status: 500 }
    );
  }
}
