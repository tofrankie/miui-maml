# 21 - 性能与附录

[返回目录](00-index.md)

## 性能优化

关键优化原则：

1. **使用 const 变量**：`const="true"` 的变量仅在初始化时计算一次
2. **设置合适的 frameRate**：慢动画使用较低帧率
3. **合理使用 layerType**：带 `layerType` 的元素有优化渲染
4. **最小化元素数量**：元素越少性能越好
5. **使用硬件加速**：在根标签设置 `useHardwareCanvas="true"`
6. **优化图片尺寸**：使用适当大小的图片
7. **避免不必要的动画**：不可见时停止动画
8. **正确使用 visibility**：隐藏元素设 `visibility="0"` 以跳过渲染

```xml
<!-- 优化示例：使用 layer 和 const -->
<Layer frameRate="0">
    <Var name="staticValue" expression="100" const="true"/>
    <!-- 元素仅在必要时更新 -->
</Layer>
```

---

## AOD 息屏

AOD 元素用于息屏显示界面：

```xml
<Aod version="1" frameRate="1" screenWidth="1080">
    <DateTime x="540" y="400" align="center" size="180" color="#ffffff" format="HH:mm"/>
    <DateTime x="540" y="550" align="center" size="36" color="#ffffff" format="MM/dd EEEE"/>
</Aod>
```

AOD 专用注意事项：

- 使用极低帧率（1 或更低）以节省电量
- 最小化元素数量
- 避免复杂动画
- 在 OLED 屏幕上使用深色以减少功耗

---

## 常用包名类名及获取方法

常用系统应用包名和类名：

| 应用     | 包名                              | 类名                                                    |
| -------- | --------------------------------- | ------------------------------------------------------- |
| 设置     | com.android.settings              | com.android.settings.MainSettings                       |
| 电话     | com.android.dialer                | com.android.dialer.DialtactsActivity                    |
| 联系人   | com.android.contacts              | com.android.contacts.activities.PeopleActivity          |
| 短信     | com.android.mms                   | com.android.mms.ui.ConversationList                     |
| 相机     | com.android.camera                | com.android.camera.Camera                               |
| 相册     | com.miui.gallery                  | com.miui.gallery.activity.HomePageActivity              |
| 音乐     | com.miui.player                   | com.miui.player.MusicBrowserActivity                    |
| 浏览器   | com.android.browser               | com.android.browser.BrowserActivity                     |
| 日历     | com.android.calendar              | com.android.calendar.AllInOneActivity                   |
| 时钟     | com.android.deskclock             | com.android.deskclock.DeskClock                         |
| 笔记     | com.miui.notes                    | com.miui.notes.ui.NotesListActivity                     |
| 文件管理 | com.mi.android.globalFileexplorer | com.mi.android.globalFileexplorer.activity.FileActivity |
| 天气     | com.miui.weather2                 | com.miui.weather2.ActivityWeatherMain                   |
| 主题壁纸 | com.android.thememanager          | com.android.thememanager.ThemeResourceTabActivity       |
| 微信     | com.tencent.mm                    | com.tencent.mm.ui.LauncherUI                            |
| QQ       | com.tencent.mobileqq              | com.tencent.mobileqq.activity.SplashActivity            |
| 淘宝     | com.taobao.taobao                 | com.taobao.tao.welcome.Welcome                          |
| 支付宝   | com.eg.android.AlipayGphone       | com.eg.android.AlipayGphone.AlipayLogin                 |

**获取包名和类名的方法：**

1. 使用开发者选项 → 指针位置
2. 使用 ADB 命令：`adb shell dumpsys window | findstr mCurrentFocus`
3. 使用第三方工具查看正在运行的应用

```xml
<!-- 示例：打开微信 -->
<IntentCommand action="android.intent.action.MAIN"
    package="com.tencent.mm"
    class="com.tencent.mm.ui.LauncherUI"/>
```

---

## Trigger 动作类型汇总

```xml
<Trigger action="down" />        <!-- 触摸按下 -->
<Trigger action="up" />          <!-- 触摸释放 -->
<Trigger action="move" />        <!-- 触摸移动 -->
<Trigger action="cancel" />      <!-- 触摸取消 -->
<Trigger action="double" />      <!-- 双击 -->
<Trigger action="up,cancel" />   <!-- 释放或取消（组合） -->
<Trigger action="init" />        <!-- 初始化 -->
<Trigger action="end" />         <!-- 动画结束 -->
<Trigger action="content_1" />   <!-- 自定义命名动作 -->
<Trigger action="resume" />      <!-- 屏幕亮起/曝光（ExternalCommands） -->
<Trigger action="pause" />       <!-- 屏幕熄灭（ExternalCommands） -->
<Trigger action="broadcast" broadcastAction="xxx" />  <!-- 接收广播 -->
```

---

## Layer 元素

```xml
<Layer x="200" y="300" width="560" height="560" frameRate="0">
    <!-- 内部刷新频率低的内容经过优化 -->
</Layer>
```

Layer 对内部刷新不高的元素有着非常大的优化作用，但有一点要注意：它会自动移至当前界面图层的最上方。
