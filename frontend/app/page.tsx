import Link from "next/link";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={styles.main}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>
          Chinh phục đỉnh cao <br />
          <span className={styles.highlight}>Lập trình thi đấu</span>
        </h1>
        <p className={styles.subtitle}>
          Cùng hàng ngàn sinh viên ôn luyện cho kỳ thi Olympic Tin học 2025.
          Thực hành các bài toán thực tế, theo dõi tiến độ và leo top bảng xếp hạng.
        </p>
        <div className={styles.ctaGroup}>
          <Link href="/problems" className="btn btn-primary">
            Bắt đầu ngay
          </Link>
          <Link href="/leaderboard" className={styles.secondaryBtn}>
            Xem xếp hạng
          </Link>
        </div>
      </div>
    </div>
  );
}
