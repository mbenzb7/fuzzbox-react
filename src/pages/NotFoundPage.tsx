import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="empty-message">
      <h2>404 - ไม่พบหน้านี้</h2>
      <p>
        <Link to="/">กลับหน้าแรก</Link>
      </p>
    </div>
  );
}