# 贡献与发布

## 修改

- 主题注册、设置和装饰组件位于 `index.js`。
- 视觉样式位于 `style.css`，所有规则必须由 `html.ql-theme-active` 门控。
- 图标与封面资源放在插件根目录，并使用相对路径引用。
- 不提交 `dist/`、`preview/`、`MEMORY.md`、调试截图、压缩包或用户数据。

## 验证

```powershell
node --check index.js
node --test tests/contract.test.mjs tests/onboarding.test.mjs
```

测试覆盖版本一致性、三款主题注册、独立配色与切换、设置、首次引导与升级提示、主题源索引和关键样式。

## 发布

1. 同步更新 `manifest.json`、`package.json`、`index.js` 中的更新说明和 README，检查三款主题的深浅色预览。
2. 运行全部测试。
3. 提交并推送当前仓库。
4. 在线插件源会从同一仓库读取 Manifest，不需要修改 `echo-plugins.json` 的版本字段。
5. 插件 ID、仓库地址、目录位置或在线标签发生变化时，需另行更新官方源索引。修改本仓库的标签只影响直接添加本仓库的用户。

官方索引收录后，用户添加：

```text
https://github.com/hoowhoami/EchoMusicPlugins
```

即可在 EchoMusic「插件管理 → 在线插件」中安装。
