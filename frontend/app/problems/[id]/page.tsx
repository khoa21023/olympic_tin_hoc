"use client";

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import styles from './page.module.css';

interface Problem {
    id: number;
    title: string;
    description: string;
    inputFormat: string;
    outputFormat: string;
    exampleInput: string;
    exampleOutput: string;
}

interface SubmissionResult {
    status: string;
    executionTime?: string;
    memory?: string;
    details?: string;
}

export default function ProblemDetail() {
    const { id } = useParams();
    const [problem, setProblem] = useState<Problem | null>(null);
    const [code, setCode] = useState("// Viết lời giải của bạn tại đây...\n");
    const [result, setResult] = useState<SubmissionResult | null>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (id) {
            fetch(`http://localhost:5000/api/problems/${id}`)
                .then(res => res.json())
                .then(data => setProblem(data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleSubmit = async () => {
        setSubmitting(true);
        setResult(null);

        try {
            const response = await fetch('http://localhost:5000/api/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problemId: id, code, language: 'cpp' })
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Submission failed", error);
            setResult({ status: "Error", details: "Network Error" });
        } finally {
            setSubmitting(false);
        }
    };

    if (!problem) return <div className="container" style={{ marginTop: '4rem' }}>Loading problem...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.problemPane}>
                <h1 className={styles.title}>{problem.title}</h1>
                <div className={styles.content}>
                    <section>
                        <h3>Mô tả</h3>
                        <p>{problem.description}</p>
                    </section>

                    <section>
                        <h3>Dữ liệu vào</h3>
                        <pre className={styles.codeBlock}>{problem.inputFormat}</pre>
                    </section>

                    <section>
                        <h3>Dữ liệu ra</h3>
                        <pre className={styles.codeBlock}>{problem.outputFormat}</pre>
                    </section>

                    <div className={styles.examples}>
                        <div>
                            <h3>Ví dụ Input</h3>
                            <pre className={styles.codeBlock}>{problem.exampleInput}</pre>
                        </div>
                        <div>
                            <h3>Ví dụ Output</h3>
                            <pre className={styles.codeBlock}>{problem.exampleOutput}</pre>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.editorPane}>
                <div className={styles.editorHeader}>
                    <span>C++ / Node.js</span>
                    <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={submitting}
                    >
                        {submitting ? 'Đang chạy...' : 'Nộp bài'}
                    </button>
                </div>
                <textarea
                    className={styles.editor}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck={false}
                />

                {result && (
                    <div className={`${styles.result} ${result.status === 'Accepted' ? styles.success : styles.error}`}>
                        <h3>Submission Result: {result.status}</h3>
                        {result.status === 'Accepted' ? (
                            <div className={styles.metrics}>
                                <span>Time: {result.executionTime}</span>
                                <span>Memory: {result.memory}</span>
                            </div>
                        ) : (
                            <p>{result.details}</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
