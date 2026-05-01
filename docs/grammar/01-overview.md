# 01 - 概述与应用

[返回目录](00-index.md)

## MAML 概述

MAML 引擎脚本语言，全称 **MIUI Application Markup Language for MORE**。

起初用于动态锁屏，使用 XML 语言描述锁屏界面，配合特定语法，后来发展为一种近乎通用的 UI 描述语言和图形渲染引擎。

MAML 通过描述 **静态 UI + 动态属性** 来实现。UI 按一定帧率刷新，界面会根据变量表达式的计算结果实时更新显示。

框架支持 **动态帧率**：当没有动画/更新时停止渲染，慢动画使用低帧率，动态动画使用高帧率（60~120fps）。

---

## 在个性化中的应用

### 百变锁屏

位于主题包 `lockscreen/advance` 目录下，描述脚本文件为 `manifest.xml`。

```xml
<?xml version="1.0" encoding="utf-8"?>
<Lockscreen version="1" frameRate="30" useVariableUpdater="DateTime.Second" screenWidth="1080" useHardwareCanvas="true">
    <Image />
    <Image />
    <Unlocker/>
    <Unlocker/>
    <DateTime/>
    …
    <Text/>
</Lockscreen>
```

### 百变壁纸

位于主题包 `miwallpaper` 目录下，描述脚本文件为 `manifest.xml`。

```xml
<MiWallpaper version="1" frameRate="30" useVariableUpdater="DateTime.Second" screenWidth="1080" useHardwareCanvas="true">
    <Image/>
    <Group/>
    …
</MiWallpaper>
```

要实现元素跟随手指滑动的效果，可使用 `#wallpaper_offset_x` 和 `#wallpaper_offset_pixel_x`。它们的关系为：

```
#wallpaper_offset_x * screen_width = -1/#wallpaper_offset_pixel_x
```

滑动场景：

- 第一屏：`wallpaper_offset_pixel_x = 0`，`wallpaper_offset_x = 0`
- 最后一屏：`wallpaper_offset_pixel_x = -1*screen_width`，`wallpaper_offset_x = 1.0`

适配设计思路：

1. 将壁纸裁剪为双屏宽度（屏宽 = `screenWidth`）
2. 设置壁纸位置：`x="-#wallpaper_offset_x * screen_width"`
3. 跟随滑动的元素位置：`x="-#wallpaper_offset_x * screen_width + relative_wallpaper_position"`

### 动态图标

位于主题包 `icons\fancy_icons\` 目录下，每个动态图标是以对应 App 包名命名的文件夹。例：日历动态图标文件夹名 "com.android.calendar"，内含 `manifest.xml`。

```xml
<Icon version="1" frameRate="30" useVariableUpdater="DateTime.Second" width="168" height="168" screenWidth="1080" useVariableUpdater="" hideApplicationMessage="">
    <Image/>
    <Text/>
    <DateTime/>
    …
</Icon>
```

### 根标签属性说明

| 属性                   | 类型    | 可用表达式/变量 | 说明                                                                                                                                                  |
| ---------------------- | ------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| frameRate              | int     | x/x             | 指定帧率。默认30。动画较慢时可使用较低帧率以省电                                                                                                      |
| screenWidth            | int     | x/x             | 设置屏幕宽度标准。如 `screenWidth="1080"` 表示布局按1080p编写，MAML 自动适配其他分辨率                                                                |
| displayDesktop         | boolean | x/x             | 默认 false。透看到桌面。**目前系统不支持**                                                                                                            |
| showSysWallpaper       | boolean | x/x             | 默认 false。锁屏显示桌面壁纸。**目前系统不支持**                                                                                                      |
| useHardwareCanvas      | boolean | x/x             | 在支持的设备上启用硬件加速。MIUI13 新功能                                                                                                             |
| width                  | int     | x/x             | 图标宽度，如 168 像素                                                                                                                                 |
| height                 | int     | x/x             | 图标高度，如 168 像素                                                                                                                                 |
| hideApplicationMessage | boolean | x/x             | 控制隐藏应用通知角标。默认 false。动态图标专用                                                                                                        |
| useVariableUpdater     | string  | x/x             | 变量更新触发器。值：Battery、DateTime.Day、DateTime.Hour、DateTime.Minute、DateTime.Second。可组合，如 `useVariableUpdater="Battery,DateTime.Minute"` |

---

## 机型适配

一个 manifest 文件可以通过设置资源和缩放比在多种设备上运行。

**资源适配：**

```
extraResources="sw1000-den320:den320:1.2,sw1000-den320::1.2,sw1000-den320-large:den320:1.2"
```

**布局适配：**

```
extraScales="sw1000-den320:1.2,sw2000-den480-large:1.8"
```

适配原则：

1. 列出所有自定义 den 和 sw 值
2. 匹配设备密度到 den 列表（最接近匹配），再匹配屏幕宽度到 sw 列表
3. 使用匹配的 swXXX-denXXX 目录资源和缩放比 Sr
4. 最终缩放：若 `scaleByDensity="true"`，资源缩放 = `Sr * device_den / matched_den`，代码缩放 = `Ss * device_den / matched_den`；若 `scaleByDensity="false"`，资源缩放 = `Sr * device_sw / matched_sw`，代码缩放 = `Ss * device_sw / matched_sw`
