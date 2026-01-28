import Link from 'next/link';
import styles from './Navbar.module.css';

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <Link href="/">OlympicPrep</Link>
            </div>
            <div className={styles.links}>
                <Link href="/problems" className={styles.link}>Luyện tập</Link>
                <Link href="/leaderboard" className={styles.link}>Bảng xếp hạng</Link>
                <Link href="/login" className={styles.cta}>Đăng nhập</Link>
            </div>
        </nav>
    );
};

export default Navbar;
