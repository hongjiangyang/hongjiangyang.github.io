# 16Curiosity · 探索性格测试

V9.0 好奇心探索图鉴。默认生活探索篇（life.js），?mode=harbor 打开保留的海港奇遇篇（data.js）。两篇独立计分和暂存，均为6段故事，每段6个连续问题，共36题；4条连续偏好轴各9题，16个原创角色，7级双端实心圆选择。左右方向按题平衡，计分按轴内题量归一化。所有计算在浏览器内存完成，无追踪、反馈上传或答案持久化。页面静态托管，结果PNG本地生成。

尚未经独立样本信效度验证；不得用于职业筛选或心理诊断。

原版保存在 Git 标签 `curiosity-v4-before-scenarios-2026-09-14`。可通过 GitHub 标签浏览旧版；回退时仅恢复 science16curiosity 目录，不回退网站其他模块。

V9 使用 assets/life8.webp 和 assets/port7.webp、assets/crew7.webp（4×4）和 assets/stories.webp（纵向六幅）呈现 AI 生成插画。profiles.js 按角色编号提供解读。结果卡仅展示角色、四维刻度、及一句话。补选不改变分数。letters.js 在浏览器内依据角色和选择生成「写给你的话」，该内容不会随 PNG 导出。

维护：node scripts/build-art-v4.mjs 仅重建旧版 SVG。node scripts/test-scoring-v4.mjs 检查当前计分。题量和分页从数据读取；类型代码是本测试的偏好编码，不等同于 MBTI，也不能直接对比不同题库版本的分数。

