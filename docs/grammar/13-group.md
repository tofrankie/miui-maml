# 13 - 组与函数

[返回目录](00-index.md)

## Group

```xml
<Group name="" x="" y="" w="" h="" clip="true" layered="true" visibility="">
    <PositionAnimation/>
    <SizeAnimation/>
    <Image/>
    <Text/>
</Group>
```

`clip="true"` 裁剪 w/h 边界外的内容。

## 命令组

```xml
<Group name="triggersContainer" >
    <Triggers>
        <Trigger action="content_1" >
            <AnimationCommand target="numAni" command="play" />
        </Trigger>
    </Triggers>
</Group>
<Button>
    <Triggers>
        <Trigger action="up">
            <MethodCommand target="triggersContainer" method="performAction" paramTypes="String" params="'content_1'"/>
        </Trigger>
    </Triggers>
</Button>
```

## 自定义函数

（MIUI12.5）

```xml
<Function name="XXXX">
    <VariableCommand />
    <IfCommand ifCondition="XXXX">
        <Consequent>
            <VariableCommand />
        </Consequent>
        <Alternate>
            <VariableCommand />
        </Alternate>
    </IfCommand>
</Function>
<FunctionCommand target="XXX" />
```

**IfCommand 完整模式：**

```xml
<Function name="XXXX">
    <VariableCommand />
    <XXXXCommand/>
    <IfCommand ifCondition="XXXX">
        <Consequent>
            <VariableCommand />
            <AnimationCommand />
            <XXXXCommand/>
        </Consequent>
        <Alternate>
            <VariableCommand />
            <AnimationCommand />
            <XXXXCommand />
        </Alternate>
    </IfCommand>
</Function>
<!-- 调用方式： -->
<FunctionCommand target="XXX" />
```

**Graphics draw 函数中的嵌套 IfCommand 示例：**

```xml
<Function name="draw">
    <IfCommand ifCondition="1">
        <Consequent>
            <GraphicsCommand target="test" command="lineStyle" paramsExp="5" colors="#FFFFFFFF"/>
            <GraphicsCommand target="test" command="moveTo" paramsExp="540 - 400, 670 - 200"/>
            <GraphicsCommand target="test" command="curveTo" paramsExp="540 + #moveX * 20, 670 + #moveY * 20, 540 + 400, 670 - 200"/>
            <IfCommand ifCondition="0">
                <Alternate>
                    <GraphicsCommand target="test" command="beginFill" colors="#7FFF0000"/>
                    <GraphicsCommand target="test" command="drawRoundRect" paramsExp="200, 600, 800, 400, 30 + #moveX * 2, 30 + #moveX * 2"/>
                </Alternate>
            </IfCommand>
        </Consequent>
    </IfCommand>
</Function>
```
