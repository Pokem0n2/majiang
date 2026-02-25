const express = require('express');
const app = express();
const port = 3070;
const { AnalyzeTiles } = require('./mahjong-analysis');

// 中间件
app.use(express.json());
app.use(express.static('public'));

// API接口
app.post('/analysis', (req, res) => {
  const { reset, tiles, show_detail } = req.body;
  console.log('Received analysis request:', req.body);
  
  try {
    const result = AnalyzeTiles(tiles);
    res.json(result);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

// 启动服务器
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${port}`);
});

// 导出模块
module.exports = app;