# X Mutual Follow Check

一个用于 `x.com` 的轻量级 Chrome 扩展，用来在用户列表中高亮显示“互关”和“单向关注”。

An easy-to-use Chrome extension for `x.com` that highlights mutual follows and one-way follows in user lists.
<img width="597" height="1133" alt="image" src="https://github.com/user-attachments/assets/5a8891d5-4f19-495d-bb36-e566485b1121" />


## 中文说明

### 功能特点

- 自动在 `https://x.com/*` 页面激活
- 互相关注显示绿色边框和 `MUTUAL` 标记
- 单向关注显示红色边框和 `ONE-WAY` 标记
- 支持 X 页面滚动后的动态列表检测
- 尽量避免依赖容易变化的样式类名

### 判断规则

插件会检查两件事：

- 你是否已经关注了对方
- 页面中是否存在 `关注了你 / follows you` 标识

结果说明：

- `MUTUAL`：你关注了对方，对方也关注了你
- `ONE-WAY`：你关注了对方，但对方没有关注你

### 本地安装教程

1. 打开 Chrome，进入 `chrome://extensions/`
2. 打开右上角“开发者模式”
3. 点击“加载已解压的扩展程序”
4. 选择当前项目文件夹

### 项目结构

```text
manifest.json   Chrome 插件配置
content.js      页面检测与标记渲染逻辑
styles.css      边框与角标样式
```

### 注意事项

- 这个插件依赖 X 当前页面结构
- 如果 X 修改了按钮文案、属性名或用户卡片结构，需要同步调整 `content.js` 里的选择器

## English

### Features

- Automatically activates on `https://x.com/*`
- Marks mutual follows with a green outline and `MUTUAL` badge
- Marks one-way follows with a red outline and `ONE-WAY` badge
- Works with dynamically loaded lists while scrolling
- Avoids fragile style-class matching as much as possible

### How It Works

The extension checks whether:

- You are already following the user
- The page shows the `follows you` indicator

Rules:

- `MUTUAL`: you follow them and they follow you
- `ONE-WAY`: you follow them but they do not follow you

### Install Locally

1. Open Chrome and go to `chrome://extensions/`
2. Enable `Developer mode`
3. Click `Load unpacked`
4. Select this project folder

### Project Structure

```text
manifest.json   Chrome extension manifest
content.js      DOM detection and overlay rendering
styles.css      Overlay and badge styles
```

### Notes

- This extension depends on X's current DOM structure.
- If X changes button labels, attributes, or user cell structure, selectors in `content.js` may need to be updated.

## License

MIT
