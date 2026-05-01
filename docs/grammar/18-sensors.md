# 18 - 传感器

[返回目录](00-index.md)

## 重力传感器

```xml
<!-- 启用重力传感器 -->
<ExternalCommands>
    <Trigger action="init">
        <SensorCommand type="gravity" command="enable"/>
    </Trigger>
</ExternalCommands>
```

| 变量       | 说明       |
| ---------- | ---------- |
| #gravity_x | x 轴重力值 |
| #gravity_y | y 轴重力值 |
| #gravity_z | z 轴重力值 |

## 方向传感器

```xml
<ExternalCommands>
    <Trigger action="init">
        <SensorCommand type="orientation" command="enable"/>
    </Trigger>
</ExternalCommands>
```

| 变量     | 说明   |
| -------- | ------ |
| #azimuth | 方位角 |
| #pitch   | 俯仰角 |
| #roll    | 横滚角 |

## 加速度传感器

```xml
<ExternalCommands>
    <Trigger action="init">
        <SensorCommand type="accelerometer" command="enable"/>
    </Trigger>
</ExternalCommands>
```

| 变量   | 说明       |
| ------ | ---------- |
| #acc_x | x 轴加速度 |
| #acc_y | y 轴加速度 |
| #acc_z | z 轴加速度 |

## 线性加速度传感器

```xml
<ExternalCommands>
    <Trigger action="init">
        <SensorCommand type="linear_acceleration" command="enable"/>
    </Trigger>
</ExternalCommands>
```

| 变量          | 说明           |
| ------------- | -------------- |
| #linear_acc_x | x 轴线性加速度 |
| #linear_acc_y | y 轴线性加速度 |
| #linear_acc_z | z 轴线性加速度 |

## 气压传感器

```xml
<ExternalCommands>
    <Trigger action="init">
        <SensorCommand type="pressure" command="enable"/>
    </Trigger>
</ExternalCommands>
```

| 变量            | 说明   |
| --------------- | ------ |
| #pressure_value | 气压值 |

## 传感器命令属性

| 属性     | 说明                                                                           |
| -------- | ------------------------------------------------------------------------------ |
| type     | 传感器类型：gravity、orientation、accelerometer、linear_acceleration、pressure |
| command  | enable：启用传感器，disable：禁用传感器                                        |
| interval | 更新间隔（毫秒），默认 100                                                     |
