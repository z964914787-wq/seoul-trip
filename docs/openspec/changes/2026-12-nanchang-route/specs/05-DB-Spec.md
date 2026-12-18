# 05 — 静态数据与本地存储

> 数据库、SQL、DDL：**N/A**。本项目是静态 Vue App。

## 1. 静态数据

| 文件 | 内容 |
|---|---|
| `src/data/trips.ts` | 首页旅行地点卡片 |
| `src/data/jiangxi.ts` | 当前路线、三日行程、TODO |
| `src/data/expenses.ts` | 费用分类、日期和固定基准支出 |

## 2. `localStorage`

费用键：

```text
our-travel-folder:expenses:v1:jiangxi-2027
```

记录字段：

- `id`
- `tripId`：`jiangxi-2027`
- `category`
- `amountCents`
- `title`
- `tripDate`
- `createdAt`
- `source`：`local`

## 3. 基准支出

```text
去程车票  ¥880（2 人，已出票）
南昌酒店  ¥362（2 晚，已订）
合计      ¥1,242
```

改签成功后：

```text
去程车票  ¥780
南昌酒店  ¥362
合计      ¥1,142
```

1 月 3 日两段票未购买，暂不写入基准支出。

## 4. 兼容规则

- 旧 `12.31` 日期映射到当前 `01.01`；
- 旧 `01.04` 日期映射到当前 `01.03`；
- 旧 D22/上饶基准记录不进入当前江西账本；
- 不删除用户本地新增记录；
- 清理缓存前必须提示用户。
