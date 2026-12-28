import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="site-container py-section">
      <h1 className="text-heading font-bold">ページが見つかりません</h1>
      <p className="my-6">アドレスが変わったか、ページが削除された可能性があります。</p>
      <Button href="/">ホームへ戻る</Button>
    </div>
  );
}
