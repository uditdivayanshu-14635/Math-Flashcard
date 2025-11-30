// Function to generate a random integer
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Advanced Math Questions (Class 10-12 Topics)
 * Type 'fixed': Statically defined question and answer.
 * Type 'generated': Question generated at runtime.
 */
const advancedQuestions = [
    // --- Calculus (Differentiation & Integration) ---
    {
        topic: "Calculus: Differentiation",
        type: "generated",
        generate: () => {
            const a = getRandomInt(2, 5);
            const b = getRandomInt(1, 3);
            const q = `Find the derivative of $f(x) = ${a}x^${b}$ at $x=1$.`;
            const ans = a * b;
            return { question: q, answer: ans.toString() };
        }
    },
    {
        topic: "Calculus: Integration",
        type: "generated",
        generate: () => {
            const n = getRandomInt(1, 3);
            // Definite integral of x^n from 0 to 1 -> 1/(n+1)
            const ans = 1 / (n + 1);
            const q = `Evaluate the definite integral $\\int_{0}^{1} x^${n} \\,dx$. (As a decimal: X.XX)`;
            return { question: q, answer: ans.toFixed(2) }; 
        }
    },
    {
        topic: "Limits",
        type: "fixed",
        question: "Evaluate $\\lim_{x \\to 0} \\frac{\\sin(2x)}{x}$.",
        answer: "2" // Using L'Hopital's or standard limit rule
    },

    // --- Algebra & Matrices ---
    {
        topic: "Matrices: Determinants",
        type: "fixed",
        question: "Find the determinant of $\\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$.",
        answer: "7" 
    },
    {
        topic: "Complex Numbers",
        type: "fixed",
        question: "What is $i^{10}$? (Answer: 1, -1, i, or -i)",
        answer: "-1" 
    },
    {
        topic: "Sequences & Series (AP)",
        type: "generated",
        generate: () => {
            const a = getRandomInt(2, 5);
            const d = getRandomInt(1, 3);
            const n = 5;
            // a_n = a + (n-1)d
            const ans = a + (n - 1) * d;
            const q = `Find the 5th term of the A.P. starting with $a=${a}$ and common difference $d=${d}$.`;
            return { question: q, answer: ans.toString() };
        }
    },
    
    // --- Probability & Statistics ---
    {
        topic: "Probability",
        type: "fixed",
        question: "A bag has 3 red and 7 blue balls. What is the probability of drawing a red ball?",
        answer: "3/10" // or 0.3
    },
    {
        topic: "Statistics: Variance",
        type: "fixed",
        question: "If the standard deviation of a dataset is 4, what is the variance?",
        answer: "16" // Variance = (Standard Deviation)^2
    },

    // --- Vectors & 3D Geometry ---
    {
        topic: "Vectors",
        type: "fixed",
        question: "Find the dot product of $\\mathbf{A}=(1, 2, 3)$ and $\\mathbf{B}=(2, 1, 0)$.",
        answer: "4" 
    },
    
    // --- Trigonometry ---
    {
        topic: "Trigonometry",
        type: "fixed",
        question: "If $\\sin(\\theta) = 3/5$ and $\\theta$ is acute, what is $\\cos(\\theta)$?",
        answer: "4/5" 
    },
    {
        topic: "Trigonometry Identities",
        type: "fixed",
        question: "What is the value of $\\sin^2(10^{\\circ}) + \\cos^2(10^{\\circ})$?",
        answer: "1" 
    },
];