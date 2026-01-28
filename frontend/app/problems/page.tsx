"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

interface Problem {
    id: number;
    title: string;
    difficulty: string;
    description: string;
}

export default function ProblemsPage() {
    const [problems, setProblems] = useState<Problem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/problems')
            .then(res => res.json())
            .then(data => {
                setProblems(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch problems", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Đang tải...</div>;

    return (
        <div className="container">
            <h1 className={styles.heading}>Danh sách bài tập</h1>
            <div className={styles.grid}>
                {problems.map((problem) => (
                    <div key={problem.id} className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h2 className={styles.cardTitle}>{problem.title}</h2>
                            <span className={`${styles.badge} ${styles[problem.difficulty === 'Dễ' ? 'easy' : problem.difficulty === 'Trung bình' ? 'medium' : 'hard']}`}>
                                {problem.difficulty}
                            </span>
                        </div>
                        <p className={styles.description}>{problem.description}</p>
                        <Link href={`/problems/${problem.id}`} className={styles.solveBtn}>
                            Giải bài ngay &rarr;
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
