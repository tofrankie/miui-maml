# 12 - Graphics 画布

[返回目录](00-index.md)

## Graphics 画布

**MIUI14 新增。** 提供编程式绘图能力。

```xml
<Graphics name="test" w="1080" h="2000">
    <OnDraw>
        <GraphicsCommand target="test" command="createGradientBox" paramsExp="300, 300, 500, 500, 'circleMatrix'"/>
        <GraphicsCommand target="test" command="lineStyle" paramsExp="30"/>
        <GraphicsCommand target="test" command="beginFill" colors="#FFFF0000"/>
        <GraphicsCommand target="test" command="drawCircle" paramsExp="400, 400, 100"/>
        <GraphicsCommand target="test" command="drawRect" paramsExp="0, 0, 400, 400"/>
    </OnDraw>
</Graphics>
```

---

## GraphicsCommand 命令类型

| 命令              | 说明               |
| ----------------- | ------------------ |
| createGradientBox | 设置渐变样式       |
| lineGradientStyle | 设置线性渐变样式   |
| drawRoundRect     | 绘制圆角矩形       |
| drawCircle        | 绘制圆形           |
| lineTo            | 绘制直线到某点     |
| lineStyle         | 设置线条样式       |
| beginFill         | 开始实心填充       |
| beginGradientFill | 开始渐变填充       |
| drawRect          | 绘制矩形           |
| moveTo            | 移动到某点         |
| curveTo           | 绘制二次贝塞尔曲线 |
| cubicCurveTo      | 绘制三次贝塞尔曲线 |

---

## 几何图形

使用内存高效的渲染替代 `<Image>` 元素。

### 矩形

```xml
<Rectangle x="10" y="20" w="100" h="200" cornerRadius="5,10" strokeColor="#ff00ff00" fillColor="#ff000000" weight="5"/>
```

### 椭圆

```xml
<Ellipse x="10" y="20" w="100" h="200" strokeColor="#ff00ff00" fillColor="#ff000000" weight="5"/>
```

### 圆形

```xml
<Circle x="10" y="20" r="50" strokeColor="#ff00ff00" fillColor="#ff000000" weight="5"/>
```

### 弧形

```xml
<Arc x="10" y="20" w="100" h="200" startAngle="10" sweep="50" close="true" strokeColor="#ff00ff00" fillColor="#ff000000" weight="5"/>
```

### 线段

```xml
<Line x="10" y="20" x1="100" y1="200" strokeColor="#ff00ff00" weight="5"/>
```

### 渐变支持

**线性渐变 LinearGradient：**

```xml
<LinearGradient x="#screen_width" y="0" x1="0" y1="#screen_height" tile="clamp">
    <GradientStop color="#050B2A" position="0"/>
    <GradientStop color="#81425D" position="0.5"/>
    <GradientStop color="#C87960" position="1"/>
</LinearGradient>
```

**径向渐变 RadialGradient**（圆心+半径）和**扫描渐变 SweepGradient**（中心+旋转）也支持。

平铺模式：clamp（拉伸）、mirror（镜像）、repeat（重复）
