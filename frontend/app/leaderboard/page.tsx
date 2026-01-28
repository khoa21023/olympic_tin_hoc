import styles from './page.module.css';

const leaderboardData = [
    { rank: 1, name: "Nguyen Van A", score: 1500, solved: 15, school: "Hanoi University of Science" },
    { rank: 2, name: "Tran Thi B", score: 1450, solved: 14, school: "FPT University" },
    { rank: 3, name: "Le Van C", score: 1400, solved: 14, school: "Polytechnic University" },
    { rank: 4, name: "Pham Minh D", score: 1350, solved: 13, school: "Vietnam National University" },
    { rank: 5, name: "Hoang Anh E", score: 1300, solved: 12, school: "Foreign Trade University" },
];

export default function LeaderboardPage() {
    return (
        <div className="container">
            <h1 className={styles.heading}>Leaderboard</h1>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Hạng</th>
                            <th>Học sinh</th>
                            <th>Trường học</th>
                            <th>Bài giải</th>
                            <th>Điểm số</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboardData.map((user) => (
                            <tr key={user.rank} className={styles.row}>
                                <td>
                                    <span className={`${styles.rank} ${user.rank <= 3 ? styles[`top${user.rank}`] : ''}`}>
                                        #{user.rank}
                                    </span>
                                </td>
                                <td className={styles.name}>{user.name}</td>
                                <td className={styles.school}>{user.school}</td>
                                <td>{user.solved}</td>
                                <td className={styles.score}>{user.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
