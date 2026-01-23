// Vercel Serverless Function - 千问API代理（支持OCR和文本分析）
export default async function handler(req, res) {
  // 设置CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 处理OPTIONS预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 只允许POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { image, text } = req.body;

    if (!text && !image) {
      return res.status(400).json({ error: '缺少请求内容' });
    }

    // 构建消息内容
    const messageContent = [];
    
    if (image) {
      messageContent.push({ image: image });
    }
    
    if (text) {
      messageContent.push({ text: text });
    }

    // 调用千问API
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.QWEN_API_KEY || 'sk-d89e8cfb1eea4dfd90ddc3f5a8899910'}`,
        'X-DashScope-SSE': 'disable'
      },
      body: JSON.stringify({
        model: 'qwen-vl-plus',
        input: {
          messages: [
            {
              role: 'user',
              content: messageContent
            }
          ]
        },
        parameters: {
          result_format: 'message'
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('千问API错误:', errorText);
      return res.status(response.status).json({ 
        error: `千问API请求失败: ${response.status}`,
        details: errorText 
      });
    }

    const data = await response.json();

    // 返回结果
    return res.status(200).json(data);

  } catch (error) {
    console.error('API错误:', error);
    return res.status(500).json({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
}
