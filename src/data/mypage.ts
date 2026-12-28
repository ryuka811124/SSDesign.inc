/** The sample client page published on ssdgn.info (/payment02 and /forums), reproduced as a labelled sample. */
export const steps = ["受発注未確定", "受注制作", "納品", "お支払い"];

export const sample = {
  id: "000011",
  client: "札幌太郎様",
  title: "シートデザイン及び施工",
  status: "デザインの制作中です",
  current: 1,
  total: "50,000",
  due: { year: "2022年", day: "2月1日", iso: "2022-02-01" },
  items: [
    ["ウィンドーサインシートデザイン制作", "20,000"],
    ["施工作業", "22,000"],
    ["その他諸経費", "8,000"],
  ],
  topics: [
    { title: "タペストリー設置の件", body: "おもりを4つ使用します。店舗入り口の右側に上からつるして、おもりで固定します。" },
    { title: "壁紙打ち合わせ日程の件につきまして", body: "お世話になっております。打ち合わせの日程" },
    { title: "店舗入り口上の看板設置につきまして", body: "壁がタイルとコンクリートのため、設置は金具で固定。寸法確認してください。" },
    { title: "看板サイズの件", body: "看板のサイズは縦2800mm、横800mmです。" },
  ],
};
