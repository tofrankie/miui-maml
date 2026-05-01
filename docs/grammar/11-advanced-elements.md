# 11 - 高级元素

[返回目录](00-index.md)

## 虚拟屏幕

```xml
<VirtualScreen name="vs" w="440" h="440">
    <Rectangle x="220" y="220" align="center" alignV="center" w="440" h="440" fillColor="#ff0000"/>
    <Circle x="220" y="220" r="100" fillColor="#000000" />
    <Text x="220" y="220" color="#ffffff" size="80" textExp="'虚拟屏幕'" align="center" alignV="center" />
</VirtualScreen>
<Image x="100" y="100" src="vs" useVirtualScreen="true" cornerRadius="100" blur="10"/>
```

---

## 音视频

**MIUI14 新增。** 用于动态壁纸和锁屏模块。支持 mp4、avi、mp3、wav。

要求：

- 文件大小必须小于 50MB
- 动态壁纸中，如果视频在其他元素下方，需设置 `layerType="bottom"` 并在根节点添加 `transparentSurface="true"`

```xml
<!-- 在锁屏中 -->
<Lockscreen version="2" frameRate="30" screenWidth="1080">
  <Video name="mamlVideo" layerType="bottom"/>
</Lockscreen>

<!-- 视频命令 -->
<VideoCommand target="mamlVideo" command="config" path="'video/file_1.mp4'" loop="1" scaleMode="2"/>
<VideoCommand target="mamlVideo" command="play"/>
<VideoCommand target="mamlVideo" command="pause"/>
<VideoCommand target="mamlVideo" command="setVolume" volume="1"/>
<VideoCommand target="mamlVideo" command="seekTo" time="10000"/>
```

视频相关变量：

| 变量                | 说明             |
| ------------------- | ---------------- |
| videoName.playState | 播放状态字符串   |
| videoName.duration  | 文件时长（毫秒） |
| videoName.position  | 当前位置（毫秒） |

---

## 混合模式

```xml
<Group x="300" y="500" w="200" h="200" layered="true">
    <Image src="test.png"/>
    <Image src="mask.png" xfermode="dst_in" />
</Group>
```

混合模式值：clear、src、dst、src_over、dst_over、src_in、dst_in、src_out、dst_out、src_atop、dst_atop、xor、add、Multiply、Screen、Overlay、Darken、Lighten

| xfermodeNum | xfermode | 效果     |
| ----------- | -------- | -------- |
| 0           | clear    | 清除     |
| 1           | src      | 源       |
| 2           | dst      | 目标     |
| 3           | src_over | 源覆盖   |
| 4           | dst_over | 目标覆盖 |
| 5           | src_in   | 源入     |
| 6           | dst_in   | 目标入   |
| 7           | src_out  | 源出     |
| 8           | dst_out  | 目标出   |
| 9           | src_atop | 源在上   |
| 10          | dst_atop | 目标在上 |
| 11          | xor      | 异或     |

---

## 笔刷

用于创建擦除/刮刮卡效果，与混合模式结合使用。

```xml
<Paint x="0" y="0" w="1080" h="1920" color="#ff6600" weight="40" />
```

刮刮卡效果示例：

```xml
<Wallpaper />
<Group x="0" y="0" w="1080" h="1920" layered="true">
    <Image x="0" y="0" src="fg.png"/>
    <Paint weight="50" w="1080" h="1920" xfermode="clear" />
</Group>
```

---

## 图片变形

使用 float[] 数组定义网格顶点。

```xml
<Var name="img_w" expression="400" const="true" />
<Var name="img_h" expression="400" const="true" />
<Var name="img_m" expression="2" const="true" />
<Var name="img_n" expression="2" const="true" />
<Var name="mesharr" type="float[]" size="18" />
<ExternalCommands>
    <Trigger action="init">
        <VariableCommand name="scale_wh" expression="int(#raw_screen_width/1.08)/1000" />
        <LoopCommand count="(#img_m+1)*(#img_n+1)" indexName="__a">
            <VariableCommand name="mesharr" type="float[]" index="#__a*2" expression="int(#img_w/#img_m)*(#__a%(#img_m+1))" />
            <VariableCommand name="mesharr" type="float[]" index="#__a*2+1" expression="int(#img_h/#img_n)*int(#__a/(#img_m+1))" />
        </LoopCommand>
    </Trigger>
</ExternalCommands>
<Image x="0" y="0" scale="#scale_wh" src="bg3.jpg" mesh="2,2" meshVertsArr="mesharr" />
```
