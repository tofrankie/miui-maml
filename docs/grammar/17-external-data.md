# 17 - 外部数据

[返回目录](00-index.md)

## 消息通知

可以读取短信和未接来电计数。

| 变量               | 说明       |
| ------------------ | ---------- |
| #sms_unread_count  | 未读短信数 |
| #call_missed_count | 未接来电数 |

## 天气查询

使用内置天气查询组件直接调用系统天气数据：

```xml
<WeatherInfo />
```

天气变量：

| 变量                      | 说明                    |
| ------------------------- | ----------------------- |
| #weather_id               | 天气 ID（对应天气图标） |
| #weather_temperature      | 当前温度                |
| #weather_low_temperature  | 最低温度                |
| #weather_high_temperature | 最高温度                |
| #weather_wind_level       | 风力等级                |
| #weather_humidity         | 湿度                    |
| #weather_pm25             | PM2.5                   |
| #weather_aqi              | 空气质量指数            |
| #weather_city_id          | 城市 ID                 |
| @weather_city             | 城市名称                |
| @weather_weather          | 天气描述                |
| @weather_wind_direction   | 风向                    |
| @weather_publish_time     | 发布时间                |
| @weather_date             | 天气日期                |

## 运动计步

```xml
<!-- 获取计步数据 -->
<ExternalCommands>
    <Trigger action="init">
        <ExternCommand command="requestSportStep"/>
    </Trigger>
</ExternalCommands>
```

| 变量              | 说明 |
| ----------------- | ---- |
| #sport_step_count | 步数 |

## 语音文字

**MIUI14 新增，仅限小部件：**

| 变量        | 说明             |
| ----------- | ---------------- |
| @voice_text | 语音识别文本内容 |

## 作息

| 变量               | 说明                         |
| ------------------ | ---------------------------- |
| #rest_status       | 0：非作息时段，1：作息时段中 |
| #rest_start_hour   | 作息开始小时                 |
| #rest_start_minute | 作息开始分钟                 |
| #rest_end_hour     | 作息结束小时                 |
| #rest_end_minute   | 作息结束分钟                 |

## 闹钟

| 变量             | 说明           |
| ---------------- | -------------- |
| @next_alarm_time | 下一个闹钟时间 |

## 日程

| 变量                    | 说明           |
| ----------------------- | -------------- |
| @next_schedule_title    | 下一个日程标题 |
| @next_schedule_time     | 下一个日程时间 |
| @next_schedule_location | 下一个日程地点 |
