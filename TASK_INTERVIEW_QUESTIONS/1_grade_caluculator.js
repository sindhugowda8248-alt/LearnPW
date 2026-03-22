// Score 90–100 → A
// Score 80–89  → B
// Score 70–79  → C
// Score 60–69  → D
// Score 0–59   → F
// Invalid      → Error message
let grade;
let score = 75;
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
}
else if (score >= 70) {
    grade = "C";
}
else if (score >= 60) {
    grade = "D";
} else {
    grade = "F";
}
console.log("For the score", score, "Grade is ->", grade);
console.log(`For the score ${score} "Grade is -> ", ${grade}`);

