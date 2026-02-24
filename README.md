# 麻将胡牌分析

一个基于 Node.js 的麻将胡牌分析工具，用于分析麻将手牌的听牌情况、舍牌推荐等。

## 功能特性

- 分析手牌的听牌情况
- 推荐舍牌策略
- 计算速度和危险度
- 支持万、筒、条、字牌的分析
- 响应式网页界面，支持移动设备

## 技术栈

- **后端**：Node.js + Express
- **前端**：HTML + CSS + JavaScript
- **分析算法**：基于日本麻将规则的向听数计算和进张分析

## 安装和运行

### 前提条件

- Node.js 14.0 或更高版本
- npm 6.0 或更高版本

### 安装步骤

1. 克隆仓库

```bash
git clone <仓库地址>
cd mahjong-analysis
```

2. 安装依赖

```bash
npm install
```

3. 启动服务器

```bash
node index.js
```

4. 访问应用

在浏览器中打开 `http://localhost:3070`

## 使用方法

1. **输入手牌**：在顶部输入框中输入麻将牌，格式为 `1m2m3m 4p5p6p 7s8s9s`，其中 `m` 代表万，`p` 代表筒，`s` 代表条，`z` 代表字牌。

2. **点击牌按钮**：也可以通过点击下方的牌按钮来选择手牌，每张牌最多选择4张。

3. **查看分析结果**：当手牌张数为13或14张时，系统会自动分析并显示结果，包括是否听牌、听哪些牌，以及舍牌推荐。

## 项目结构

```
mahjong-analysis/
├── index.js              # 服务器入口文件
├── mahjong-analysis.js   # 麻将分析核心逻辑
├── package.json          # 项目配置和依赖
├── public/               # 静态文件目录
│   ├── index.html        # 前端页面
│   └── img/              # 麻将牌图片
└── README.md             # 项目说明
```

## 核心算法

- **向听数计算**：计算手牌距离听牌的步数
- **进张分析**：分析摸哪些牌可以减少向听数
- **舍牌推荐**：基于进张数和危险度推荐最优舍牌

## 注意事项

- 本工具基于日本麻将规则设计
- 分析结果仅供参考，实际打牌时还需要考虑对手的舍牌情况和场况
- 支持的牌型包括：一般型、七对子

## 许可证

MIT

## 致谢

- 基于 [EndlessCheng/mahjong-helper](https://github.com/EndlessCheng/mahjong-helper) 项目的算法实现
- 参考 [EndlessCheng/mahjong-helper-gui](https://github.com/EndlessCheng/mahjong-helper-gui) 项目的界面设计
