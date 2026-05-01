# 14 - 动画

[返回目录](00-index.md)

## 变量动画

```xml
<Var name="numAni">
    <VariableAnimation initPause="true" loop="false">
        <Item value="0" time="0" />
        <Item value="100" time="300" />
    </VariableAnimation>
</Var>
```

属性：`initPause`（true/false）、`loop`（true/false）、`time`（绝对毫秒）、`dtime`（相对毫秒，支持表达式）。

**带缓动和回调的变量动画：**

```xml
<Var name="numAni">
    <VariableAnimation name="numAniVar" initPause="true" loop="false">
        <Item value="0" time="0" />
        <Item value="100" time="300" />
        <Triggers>
            <Trigger action="end" condition="#numAni==100">
                <AnimationCommand target="moveAni" command="play" />
            </Trigger>
        </Triggers>
    </VariableAnimation>
</Var>
```

## 数组动画

```xml
<Array count="6" indexName="_ani">
    <Var name="arrayAni" size="6" index="#_ani" type="number[]">
        <VariableAnimation initPause="true" loop="false">
            <Item value="0" time="0" easeType="CubicEaseOut"/>
            <Item value="1" time="600"/>
        </VariableAnimation>
    </Var>
</Array>
<Button x="540" y="0" w="540" h="540">
    <Triggers>
        <Trigger action="up">
            <AnimationCommand target="arrayAni" targetIndex="0" command="play" />
            <AnimationCommand target="arrayAni" targetIndex="1" command="play" delay="300"/>
            <AnimationCommand target="arrayAni" command="play" />
        </Trigger>
    </Triggers>
</Button>
```

## 元素动画

所有元素支持：SourcesAnimation、PositionAnimation、RotationAnimation、ScaleAnimation、SizeAnimation、AlphaAnimation。

```xml
<Image x="0" y="0" pivotX="50" pivotY="50" src="bg.png">
    <SourcesAnimation>
        <Source x="0" y="0" src="bg1.png" time="0"/>
        <Source x="0" y="0" src="bg2.png" time="100"/>
    </SourcesAnimation>
    <PositionAnimation>
        <Item x="10" y="0" time="100" />
        <Item x="10" y="200" time="1000"/>
    </PositionAnimation>
    <RotationAnimation>
        <Item value="0" time="0" />
        <Item value="360" time="2000"/>
    </RotationAnimation>
    <ScaleAnimation loop="false">
        <Item value="0" time="0" />
        <Item value="1" time="1000" />
    </ScaleAnimation>
    <SizeAnimation>
        <Item w="100" h="100" time="0"/>
        <Item w="200" h="400" time="1000"/>
    </SizeAnimation>
    <AlphaAnimation>
        <Item value="255" time="0"/>
        <Item value="100" time="1000"/>
    </AlphaAnimation>
</Image>
```

## 动画控制

```xml
<AnimationCommand target="wao" command="play" />
<AnimationCommand target="goal" command="play" tags="show2" />
<AnimationCommand target="wao" command="play(0,300)" />
```

命令：play、pause、resume。支持 `play(startTime, endTime, loop, delay)`。

---

## 关键帧动画

（MIUI13）

使用 AnimState、AnimConfig 和 FolmeCommand 元素。

**AnimState** 定义元素状态属性（x、y、w、h、rotation、alpha、scale、颜色等）。

**AnimConfig** 定义动画曲线和时长。

```xml
<AnimState name="keyState" x="200" y="300" w="400" h="500"/>
<AnimConfig name="keyConfig" ease="-2, 1, 1"/>
<Rectangle name="keyRec" w="300" h="300" fillColor="#ffffffff" folmeMode="true">
    <FolmeCommand target="keyRec" states="'keyState'" command="to" config="'keyConfig'"/>
</Rectangle>
```

### AnimState

属性包括：`x, y, w, h, rotation, alpha, rotationX, rotationY, rotationZ, scaleX, scaleY, tintColor, pivotX, pivotY, pivotZ`。元素特有：`r`（Circle）、`textSize, textColor, textShadowColor`（Text）、`fillColor, strokeColor, cornerRadiusX, cornerRadiusY, strokeWeight`（几何图形）。

颜色值必须使用 `0xffffffff` 格式，不能用 `#ffffffff`。

更新命令（方式一 — 内联）：

```xml
<AnimStateCommand target="keyState" command="update"
    attrsExp="'x', 'y'" valuesExp="100, 300"/>
```

更新命令（方式二 — 数组）：

```xml
<Var name="stateAttr" type="String[]"
    values="'x', 'y','w', 'h', 'fillColor', 'rotation', 'alpha', 'scaleX', 'scaleY'" />
<Var name="stateValue" type="number[]"
    values="300, 300, 500, 500, 0xfff00000, 100, 20, 0.3, 0.3" />
<AnimStateCommand target="keyState" command="update"
    attrArrayNameExp="'stateAttr'" valueArrayNameExp="'stateValue'"/>
```

移除和清除：

```xml
<AnimStateCommand target="keyState" command="remove" attrsExp="'x', 'y'" />
<AnimStateCommand target="keyState" command="clear" />
```

### AnimConfig

```xml
<AnimConfig name="keyConfig" ease="-2, 1, 1"/>
```

带子属性覆盖：

```xml
<AnimConfig name="keyConfig" property="'x', 'y'" ease="-2,0.1, 2">
    <Special name="s1" property="'w', 'h'" ease="5, 500" fromSpeed="500" />
</AnimConfig>
```

带回调：

```xml
<AnimConfig name="keyConfig" ease="-2, 1, 0.6"
    onBegin="'FunctionA'"
    onComplete="'FunctionB'"
    onUpdate="'FunctionC'"/>
```

更新、移除、清除命令：

```xml
<AnimConfigCommand target="keyConfig" command="update"
    attrsExp="'ease'" valuesExp="-2, 1, 1"/>
<AnimConfigCommand target="keyConfig" command="update"
    subNameExp="s1" attrsExp="'prperty'"
    valuesExp="'rotationX', 'rotationY'"/>
<AnimConfigCommand target="keyConfig" command="remove" attrExp="'ease'" />
<AnimConfigCommand target="keyConfig" command="clear" />
```

### FolmeCommand

```xml
<FolmeCommand target="做动画元素名称"
    command="to/setTo/fromTo/cancel"
    states="state元素名称表达式集合"
    config="config元素名称" params=""/>
```

命令：

```xml
<FolmeCommand target="test" command="to" states="'stateTo'" config="'configA'" />
<FolmeCommand target="test" command="setTo" states="'stateTo'" />
<FolmeCommand target="test" command="fromTo" states="'stateFrom', 'stateTo'" config="'configA'"/>
<FolmeCommand target="test" command="cancel" />
<FolmeCommand target="test" command="cancel" params="'x', 'y'"/>
```

### 完整关键帧动画示例

```xml
<Lockscreen frameRate="60" screenWidth="1080" version="2">
    <Wallpaper />

    <Var name="stateAttr" type="String[]" const="true"
        values="'x', 'y','w', 'h', 'fillColor', 'rotation', 'alpha', 'scaleX', 'scaleY', 'pivotX', 'pivotY', 'pivotZ', 'rotationX', 'rotationY', 'rotationZ', 'strokeColor', 'cornerRadiusX', 'cornerRadiusY', 'strokeWeight'" />
    <Var name="stateValue" type="number[]" const="true"
        values="300, 300, 500, 500, 0xfff00000, 0, 200, 1, 1, 300, 300, 0, 0, 0, 180, 0xffffff00, 10 ,10, 6" />

    <AnimState name="keyState"/>
    <AnimConfig name="keyConfig" ease="-2, 1, 0.6"
        onBegin="'FunctionA'" onComplete="'FunctionB'" onUpdate="'FunctionC'"/>

    <Function name="FunctionA">
        <VariableCommand name="onBeginNum" expression="0"/>
        <VariableCommand name="onCompleteNum" expression="0"/>
        <VariableCommand name="onUpdateNum" expression="0"/>
        <VariableCommand name="onBeginNum" expression="#onBeginNum+1"/>
    </Function>
    <Function name="FunctionB">
        <VariableCommand name="onCompleteNum" expression="#onCompleteNum+1"/>
        <AnimStateCommand target="keyState" command="update"
            attrsExp="'y','fillColor','alpha','strokeWeight'"
            valuesExp="700,0xffffffff,255,0"/>
        <FolmeCommand target="aniRec" states="'keyState'"
            command="to" config="'keyConfig'"/>
    </Function>
    <Function name="FunctionC">
        <VariableCommand name="onUpdateNum" expression="#onUpdateNum+1"/>
    </Function>

    <Rectangle name="keyRec" w="300" h="300" fillColor="#ffffffff"
        folmeMode="true" touchable="true">
        <Triggers>
            <Trigger action="up">
                <AnimStateCommand target="keyState" command="update"
                    attrArrayNameExp="'stateAttr'"
                    valueArrayNameExp="'stateValue'" />
                <FolmeCommand target="keyRec" states="'keyState'"
                    command="to" config="'keyConfig'"/>
            </Trigger>
        </Triggers>
    </Rectangle>

    <Text x="100" y="1600" color="#ffff0000" size="42"
        textExp="'动画开始时：'+#onBeginNum"/>
    <Text x="100" y="1650" color="#ffff0000" size="42"
        textExp="'动画结束后：'+#onCompleteNum"/>
    <Text x="100" y="1700" color="#ffff0000" size="42"
        textExp="'动画更新中：'+#onUpdateNum"/>
</Lockscreen>
```

### 曲线类型

| 曲线       | 类型值 | 说明                 |
| ---------- | ------ | -------------------- |
| friction   | -4     | 物理摩擦             |
| accelerate | -3     | 物理加速             |
| spring_phy | -2     | 物理弹簧（保留状态） |
| duration   | -1     | 物理线性             |
| spring     | 0      | 弹簧（保留状态）     |
| linear     | 1      | 线性                 |
| quadIn     | 2      | 二次插值入           |
| quadOut    | 3      | 二次插值出           |
| quadInOut  | 4      | 二次插值入出         |
| cubicIn    | 5      | 三次插值入           |
| cubicOut   | 6      | 三次插值出           |
| cubicInOut | 7      | 三次插值入出         |
| quartIn    | 8      | 四次插值入           |
| quartOut   | 9      | 四次插值出           |
| quartInOut | 10     | 四次插值入出         |
| quintIn    | 11     | 五次插值入           |
| quintOut   | 12     | 五次插值出           |
| quintInOut | 13     | 五次插值入出         |
| sinIn      | 14     | 正弦插值入           |
| sinOut     | 15     | 正弦插值出           |
| sinInOut   | 16     | 正弦插值入出         |
| expoIn     | 17     | 指数插值入           |
| expoOut    | 18     | 指数插值出           |
| expoInOut  | 19     | 指数插值入出         |

---

## 缓动函数

内置类型：SineEaseIn/Out/InOut、QuadEaseIn/Out/InOut、CubicEaseIn/Out/InOut、QuartEaseIn/Out/InOut、QuintEaseIn/Out/InOut、ExpoEaseIn/Out/InOut、CircEaseIn/Out/InOut、BackEaseIn/Out/InOut、ElasticEaseIn/Out/InOut、BounceEaseIn/Out/InOut。

自定义缓动：`easeExp="#__ratio*#__ratio"`。
