export function calculateResult(
  questions: any[],
  answers: any
) {
  let score = 0;

  questions.forEach((q) => {
    if (answers[q.id] === q.correctAnswer) {
      score += q.marks;
    }
  });

  const totalMarks = questions.reduce(
    (sum, q) => sum + q.marks,
    0
  );

  const percentage = Number(
    ((score / totalMarks) * 100).toFixed(2)
  );

  return {
    score,
    totalMarks,
    percentage,
  };
}