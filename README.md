# 会议笔记转 PPT

将会议笔记整理为逐页汇报，并导出可编辑的 PowerPoint 文件。应用在 Anna staging 上的标识为 `@ice-studio/meeting-brief`。

## 本地预览

用浏览器打开 `bundle/index.html`。页面自带会议笔记和对应的三页示例简报，可以翻页并下载 `.pptx`。在 Anna 中打开应用后，可以粘贴自己的笔记并调用平台 AI。

## 在 staging 测试

使用 Node.js 22 或更高版本，在本目录中打开 PowerShell。以下命令使用已经登录的 staging 账号。

```powershell
npx.cmd --yes --package=@anna-ai/cli@0.1.74 anna-app validate --strict
npx.cmd --yes --package=@anna-ai/cli@0.1.74 anna-app apps publish --account https://staging.anna.partners
```

第二条命令把界面和配置上传到现有应用「会议笔记转 PPT」，并保存为版本 `0.1.1`。回到开发者控制台刷新，在应用的 Versions 中核对版本号，然后安装该版本进行体验。商店审核是后续独立步骤。

生成请求优先使用 `qwen3.8-flash`。如果供应商报告模型已下线，页面会保留笔记并显示重试按钮，下一次点击才会发起备用模型请求。

用一份新笔记生成简报，逐页核对决策、待确认事项和行动项，再用 PowerPoint 或 WPS 打开导出文件。每次点击 AI 生成都会使用平台额度。翻页和导出复用当前的生成结果。
