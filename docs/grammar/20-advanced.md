# 20 - 高级教程

[返回目录](00-index.md)

## 动态帧率

```xml
<!-- 设置动态帧率 -->
<Lockscreen version="2" frameRate="0" screenWidth="1080">
    <!-- frameRate="0" 表示动态帧率 -->
</Lockscreen>
```

当没有动画更新时，渲染停止，消耗极少资源。当高动态动画开始时，帧率自动调整到 60-120fps。

## 元素数组

```xml
<!-- 定义元素数组，count 指定元素数量 -->
<Array name="myArray" count="6" indexName="_idx">
    <Image x="#_idx*180" y="0" src="icon.png"/>
</Array>
```

## 循环

```xml
<!-- 循环命令 -->
<LoopCommand count="10" indexName="i">
    <VariableCommand name="result" expression="#result+#i"/>
</LoopCommand>
```

| 属性      | 说明                 |
| --------- | -------------------- |
| count     | 循环次数，支持表达式 |
| indexName | 循环索引变量名       |

## 贝塞尔曲线

```xml
<!-- 在 Graphics 中绘制贝塞尔曲线 -->
<Graphics name="test" w="1080" h="2000">
    <OnDraw>
        <GraphicsCommand target="test" command="lineStyle" paramsExp="5"/>
        <GraphicsCommand target="test" command="moveTo" paramsExp="100, 500"/>
        <!-- 二次贝塞尔 -->
        <GraphicsCommand target="test" command="curveTo" paramsExp="300, 100, 500, 500"/>
        <!-- 三次贝塞尔 -->
        <GraphicsCommand target="test" command="cubicCurveTo" paramsExp="600, 100, 700, 900, 900, 500"/>
    </OnDraw>
</Graphics>
```

---

## 锁屏常亮

```xml
<!-- 设置锁屏常亮 -->
<Lockscreen version="2" frameRate="0" screenWidth="1080" alwaysOn="true">
    <!-- alwaysOn="true" 启用常亮显示 -->
</Lockscreen>
```

## 全机型壁纸自适应算法

适配不同屏幕尺寸壁纸的算法：

```xml
<!-- 使用壁纸偏移变量实现视差效果 -->
<Image x="-#wallpaper_offset_x * #screen_width" src="wallpaper.png" w="2160"/>
```

设计原则：

1. 壁纸宽度应为屏幕宽度的 2 倍
2. 使用 `#wallpaper_offset_x` 计算位置
3. 跟随滑动的元素：`x="-#wallpaper_offset_x * screen_width + relative_position"`

## 自定义图片

用户可通过系统选择自定义图片：

| 变量               | 说明                     |
| ------------------ | ------------------------ |
| @custom_image_path | 自定义选择的图片文件路径 |

```xml
<Image srcExp="@custom_image_path"/>
```
