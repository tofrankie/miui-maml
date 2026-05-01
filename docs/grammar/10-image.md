# 10 - 图片

[返回目录](00-index.md)

## 常规图片

### 图片属性

| 属性             | 类型          | 说明                       |
| ---------------- | ------------- | -------------------------- |
| x, y             | number        | 位置                       |
| w, h             | number        | 宽度和高度                 |
| pivotX/Y/Z       | number        | 旋转中心                   |
| rotation         | number        | 旋转角度（360°）           |
| rotationX/Y/Z    | number        | 轴旋转                     |
| scale            | number        | 统一缩放                   |
| scaleX/Y         | number        | 轴缩放 0~1                 |
| src              | string        | 图片源路径                 |
| srcX             | int           | 源裁剪左坐标               |
| srcY             | int           | 源裁剪顶坐标               |
| srcW             | int           | 源裁剪宽度                 |
| srcH             | int           | 源裁剪高度                 |
| srcid            | number/string | 图片序列后缀               |
| alpha            | number        | 透明度 0-255               |
| antiAlias        | boolean       | 抗锯齿                     |
| srcExp           | number/string | 图片源表达式               |
| srcFormat        | string        | 源格式字符串               |
| srcParas         | number/string | 源格式参数                 |
| visibility       | number        | 可见性表达式               |
| align/alignV     | string        | 对齐                       |
| blur             | int           | 高斯模糊                   |
| useVirtualScreen | boolean       | 启用虚拟屏幕               |
| loadAsync        | boolean       | 异步加载                   |
| tint             | string        | 着色颜色（MIUI12）         |
| tintmode         | int           | 着色混合模式（MIUI12）     |
| cornerRadius     | number        | 圆角半径（MIUI14，小部件） |
| cornerRadiusExp  | number        | 圆角半径表达式（MIUI14）   |

图片示例：

```xml
<Image x="300" y="100" align="center" srcExp="'weather/weather_' + #weather_id + '.png'"/>
<Image x="300" y="100" align="center" src="weather/weather.png" srcid="#weather_id"/>
<!-- 获取应用图标 -->
<Image name="AppIcon" srcType="ApplicationIcon" srcExp="'com.android.settings,com.android.settings.MainSettings'" />
```

## 数字图片映射

```xml
<ImageNumber number="" src=""/>
```

使用 `number_0.png`、`number_1.png` 等来渲染数字。

## 文本图片映射

```xml
<ImageChars x="540" y="300" align="center" alignV="center" src="num/string.png" string="formatDate('HH:mm MM.dd',#time_sys)" charNameMap=".spot,:colon,%pct, space"/>
```

字符映射表：

| 原始字符 | 映射名称 | 说明   |
| -------- | -------- | ------ |
| .        | spot     | 点     |
| :        | colon    | 冒号   |
| %        | pct      | 百分号 |
| (空格)   | space    | 空格   |
