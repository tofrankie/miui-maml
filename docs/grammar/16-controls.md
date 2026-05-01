# 16 - 控件

[返回目录](00-index.md)

## 按钮

```xml
<Button x="" y="" w="" h="" interceptTouch="true">
    <Triggers>
        <Trigger action="down">
            <VariableCommand name="test1" expression="0" />
        </Trigger>
        <Trigger action="up">
            <VariableCommand name="test2" expression="0" />
        </Trigger>
        <Trigger action="double">
            <VariableCommand name="test3" expression="0" />
        </Trigger>
    </Triggers>
    <Normal>
        <Image/>
        <Text/>
    </Normal>
    <Pressed>
        <Image/>
        <Text/>
    </Pressed>
</Button>
```

动作类型：down、move、up、double、cancel

带条件的触发器：

```xml
<Trigger action="down" condition="#touch_x{50 || #touch_x}1030">
```

## 滑动

```xml
<Slider name="slider">
    <StartPoint x="0" y="1600" w="1080" h="320" easeType="QuadEaseOut" easeTime="1000">
        <NormalState>
            <Image x="31" y="#screen_height-117" src="unlock_button.png" />
        </NormalState>
        <PressedState>
            <Text x="640" y="240" w="640" color="#FE9D01" size="28" text="小米主题" />
        </PressedState>
        <ReachedState>
            <DateTime/>
            <Trigger>
                <SoundCommand sound="reached.mp3" volume="1"/>
            </Trigger>
        </ReachedState>
    </StartPoint>
    <EndPoint x="359" y="#screen_height-117" w="90" h="90">
        <Path x="0" y="#screen_height-117">
            <Position x="31" y="0" />
            <Position x="359" y="0" />
        </Path>
        <NormalState/>
        <PressedState/>
        <ReachedState/>
    </EndPoint>
</Slider>
```

Slider 属性：`name, StartPoint, EndPoint, haptic, alignChildren, bounceInitSpeed, bounceAcceleration, easeType, easeTime, alwaysShow, normalSound, pressedSound, reachedSound`。状态：`NormalState, PressedState, ReachedState`。

## 音乐播放器

```xml
<MusicControl name="music_control" y="800" w="1080" h="226" autoShow="true" defAlbumCover="music/default_bg.jpg" enableLyric="true" updateLyricInterval="100" visibility="false">
    <Image x="40" y="0" w="1000" h="226" src="music/music_bg.9.png" />
    <Group x="40" w="226" h="226" layered="true">
        <Image name="music_album_cover" w="226" h="226" />
        <Image w="226" h="226" src="music/music_bg.9.png" xfermode="dst_in" />
    </Group>
    <Text x="296" y="61" w="674" alignV="center"
        textExp="ifelse(strIsEmpty(@music_control.title),'暂无音乐',@music_control.title)"
        color="#000000" size="39" marqueeSpeed="30" bold="true"/>
    <Text x="296" y="117" w="350" alignV="center"
        textExp="ifelse(strIsEmpty(@music_control.artist),'--',@music_control.artist)"
        color="#000000" size="36" alpha="128" />
    <Text x="296" y="169" w="350" alignV="center"
        textExp="ifelse(strIsEmpty(@music_control.title),'--:--/--:--',formatDate('mm:ss / ',#music_control.music_position)+formatDate('mm:ss',#music_control.music_duration))"
        color="#000000" size="33" alpha="128" />
    <Button name="music_prev" x="#screen_width - 308" y="76" w="120" h="150">
        <Normal><Image x="60" y="75" align="center" src="music/prev.png" /></Normal>
        <Pressed><Image x="60" y="75" align="center" src="music/prev.png" alpha="128"/></Pressed>
    </Button>
</MusicControl>
```

属性：`name, autoShow, defAlbumCover, enableLyric, updateLyricInterval, visibility, clip`。

音乐变量：

| 变量                                  | 说明                               |
| ------------------------------------- | ---------------------------------- |
| musicName.title                       | 歌曲标题                           |
| musicName.artist                      | 艺术家名称                         |
| musicName.album                       | 专辑名称                           |
| musicName.lyric_before                | 已播放歌词                         |
| musicName.lyric_after                 | 即将播放歌词                       |
| musicName.lyric_last                  | 上一句歌词                         |
| musicName.lyric_current               | 当前歌词行                         |
| musicName.lyric_next                  | 下一句歌词                         |
| musicName.lyric_current_line_progress | 当前行歌词进度                     |
| musicName.music_duration              | 歌曲时长（毫秒）                   |
| musicName.music_position              | 当前位置（毫秒）                   |
| musicName.package                     | 来源 App 包名                      |
| musicName.class                       | 来源 App 类名                      |
| musicName.music_state                 | 播放状态：0=暂停，1=播放中         |
| musicName.user_rating_style           | 是否为系统默认音乐 App：0=否，1=是 |

## 日历

```xml
<Layer x="200" y="300" width="560" height="560" frameRate="0">
    <Var name="dw0_1" expression="(7-(#date-#day_of_week)%7)%7+1" const="true" />
    <Var name="leap_year" expression="eq((#year%4),0)*ne((#year%100),0)+eq((#year%400),0)" const="true" />
    <Var name="max_date" expression="28+ne(#leap_year+ne(#month+1,2),0)+ne((#month+1),2)+ne(#month,1)*ne(#month,3)*ne(#month,5)*ne(#month,8)*ne(#month,10)" const="true" />
    <Array name="fde" count="42" indexName="__i">
        <Text textExp="substr('日一二三四五六',#__i,1)" size="36" x="20+#__i%7*80" y="0" color="#ffffff" visibility="lt(#__i,7)" />
        <Rectangle x="#__i%7*80" y="int(#__i/7)*80+70" w="79" h="79" fillColor="argb(55,255,255,255)" visibility="int(#__i-#dw0_1+2)!=#date" />
        <Rectangle x="#__i%7*80" y="int(#__i/7)*80+70" w="79" h="79" fillColor="argb(255,50,177,105)" visibility="int(#__i-#dw0_1+2)==#date" />
        <DateTime format="d" value="#time_sys+(#__i+2-#date-#dw0_1)*86400000" size="36" x="40+#__i%7*80" y="int(#__i/7)*80+70" align="center" color="#ffffff" alpha="int(120+135*eq(#__i-#dw0_1+2,#date))" visibility="int(#__i-#dw0_1+2)*le(int(#__i-#dw0_1+2),#max_date)" />
    </Array>
</Layer>
```
