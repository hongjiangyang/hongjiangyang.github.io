# 16Curiosity · 探索性格测试

V6.0 海港奇遇版。6段相连的海港故事，每段6个连续问题，共36题；4条连续偏好轴各9题，16个原创角色，7级双端实心圆选择。左右方向按题平衡，计分按轴内题量归一化。所有计算在浏览器内存完成，无追踪、反馈上传或答案持久化。页面静态托管，结果PNG本地生成。

尚未经独立样本信效度验证；不得用于职业筛选或心理诊断。

原版保存在 Git 标签 `curiosity-v4-before-scenarios-2026-09-14`。可通过 GitHub 标签浏览旧版；回退时仅恢复 science16curiosity 目录，不回退网站其他模块。

V6 使用 assets/people.webp（4×4）和 assets/stories.webp（纵向六幅）呈现 AI 生成插画。profiles.js 按角色编号提供解读。单轴绝对分不超过 6（满分 27）时提示相邻类型，此为展示规则。

维护：node scripts/build-art-v4.mjs 仅重建旧版 SVG。node scripts/test-scoring-v4.mjs 检查当前计分。题量和分页从数据读取；类型代码是本测试的偏好编码，不等同于 MBTI，也不能直接对比不同题库版本的分数。

