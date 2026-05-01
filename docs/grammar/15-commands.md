# 15 - 命令汇总

[返回目录](00-index.md)

## 可见性命令

```xml
<Command target="test_a" property="visibility" value="true" />
```

## 动画命令

```xml
<AnimationCommand target="test_c" command="play"/>
```

## 声音命令

```xml
<SoundCommand sound="famous.wav" volume="0.5" loop="false" keepCur="true" />
```

声音文件：最大 500KB，最长 10 秒。

## 变量命令

```xml
<VariableCommand name="w" expression="#screen_width" delay="100" condition="#switch" />
```

## 通用命令

```xml
<ExternCommand command="unlock" delay="100" />
<ExternCommand command="__clearResource" />
```

**ExternCommand 完整列表：**

| 命令              | 说明                  |
| ----------------- | --------------------- |
| unlock            | 解锁                  |
| disableChargeAnim | 禁用/启用充电动画     |
| disableFod        | 禁用/启用屏下指纹     |
| disableFodAnim    | 禁用/启用屏下指纹动画 |
| \_\_clearResource | 资源清理              |
| setAodMode        | 设置锁屏常亮模式      |
| setScreenOffTime  | 设置锁屏超时          |
| requestSportStep  | 请求运动计步数据      |

**ExternalCommands（接收外部触发）：**

```xml
<ExternalCommands>
    <Trigger action="resume">
        <Command target="target.animation" value="play"/>
    </Trigger>
    <Trigger action="pause">
        <VariableCommand name="pause_time" expression="#time_sys"/>
    </Trigger>
</ExternalCommands>
```

## 打开程序

```xml
<IntentCommand action="android.intent.action.MAIN" package="com.android.thememanager" class="com.android.thememanager.ThemeResourceTabActivity" />
<ExternCommand command="unlock" delay="100" />
```

**广播 Intent：**

```xml
<IntentCommand action="miui.intent.action.TOGGLE_TORCH" broadcast="true">
    <Extra name="miui.intent.extra.IS_ENABLE" type="boolean"
        expression="ifelse(int(@__miui_version_code)}=8,#lightSwitch,1)" />
</IntentCommand>
```

## 系统开关

**蓝牙：** `<Command target="Bluetooth" value="on/off/toggle"/>`

**数据：** `<Command target="Data" value="on/off/toggle"/>`（MIUI13 及以下）

**铃声模式：** `<Command target="RingMode" value="normal,silent,vibrate"/>`

**WiFi：** `<Command target="Wifi" value="on/off/toggle"/>`

## 充电动画

```xml
<ExternCommand command="disableChargeAnim" numPara="1"/><!-- 禁用 -->
<ExternCommand command="disableChargeAnim" numPara="0"/><!-- 启用 -->
```

## 屏下指纹

```xml
<ExternCommand command="disableFod" numPara="1"/><!-- 禁用 -->
<ExternCommand command="disableFod" numPara="0"/><!-- 启用 -->
<ExternCommand command="disableFodAnim" numPara="1"/><!-- 禁用动画 -->
<ExternCommand command="disableFodAnim" numPara="0"/><!-- 启用动画 -->
```
