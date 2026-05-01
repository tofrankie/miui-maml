# 19 - 系统功能

[返回目录](00-index.md)

## 广播

可以发送和接收系统广播。

```xml
<!-- 发送广播 -->
<BroadcastCommand action="com.example.action.TEST" />

<!-- 接收广播 -->
<ExternalCommands>
    <Trigger action="broadcast" broadcastAction="com.example.action.TEST">
        <VariableCommand name="received" expression="1"/>
    </Trigger>
</ExternalCommands>
```

---

## 深色模式

| 变量                       | 说明                                       |
| -------------------------- | ------------------------------------------ |
| #\_\_darkmode_wallpaper    | 深色模式且支持壁纸变暗：0=关，1=开         |
| #\_\_darkmode              | 深色模式：0=关，1=开                       |
| #applied_light_1_wallpaper | 壁纸主色调，仅桌面时钟有效：0=深色，1=浅色 |

使用示例：

```xml
<!-- 根据深色模式切换图片 -->
<Image src="light_bg.png" visibility="!#__darkmode"/>
<Image src="dark_bg.png" visibility="#__darkmode"/>
```

---

## 锁屏设置

```xml
<!-- 锁屏常亮设置 -->
<ExternCommand command="setAodMode" numPara="1"/>

<!-- 设置锁屏超时 -->
<ExternCommand command="setScreenOffTime" numPara="30000"/>
```

---

## 多语言适配

使用字符串资源支持多语言：

```xml
<!-- 定义字符串资源 -->
<Var name="greeting" expression="'hello'" const="true"/>

<!-- 使用 format 显示不同语言 -->
<Text textExp="ifelse(#lang==1,'hello','你好')"/>
```

| 变量  | 说明                                 |
| ----- | ------------------------------------ |
| #lang | 系统语言：0=中文，1=英文，2=繁体中文 |
