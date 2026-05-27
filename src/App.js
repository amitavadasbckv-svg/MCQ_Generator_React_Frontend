import React, { useState } from "react";
import axios from "axios";

const SUBJECT_TOPICS = {
  "Computer Science": [
    "Operating Systems",
    "Data Structures",
    "Computer Networks",
    "Databases",
    "Software Engineering",
  ],

  Mathematics: [
    "Arithmetic",
    "Algebra",
    "Calculus",
    "Probability",
    "Statistics",
    "Linear Algebra",
    "Geometry",
  ],

  Statistics: [
    "Probability Theory",
    "Mathematical Statistics",
    "Applied Statistics",
    "Computational Statistics",
    "Bayesian Statistics",
    "Non-parametric Statistics",
    "Multivariate Statistics",
    "Time Series Analysis",
    "Statistical Learning",
  ],

  Physics: [
    "Mechanics",
    "Thermodynamics",
    "Optics",
    "Electromagnetism",
    "Modern Physics",
  ],

  Chemistry: [
    "Organic Chemistry",
    "Inorganic Chemistry",
    "Physical Chemistry",
    "Biochemistry",
  ],

  Biology: [
    "Cell Biology",
    "Genetics",
    "Human Physiology",
    "Ecology",
    "Evolution",
  ],

  History: [
    "Ancient History",
    "Medieval History",
    "Modern History",
    "World History",
  ],

  Geography: [
    "Physical Geography",
    "Human Geography",
    "Climatology",
    "Environmental Geography",
  ],

  "AI & ML": [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Reinforcement Learning",
  ],

  "Data Science": [
    "Data Analysis",
    "Data Visualization",
    "Statistics",
    "Big Data",
    "Data Engineering",
  ],
};

function App() {
  const [subject, setSubject] = useState("Computer Science");

  const [topic, setTopic] = useState(
    SUBJECT_TOPICS["Computer Science"][0]
  );

  const [difficulty, setDifficulty] =
    useState("Easy");

  const [numQuestions, setNumQuestions] =
    useState(5);

  const [mcqs, setMcqs] = useState([]);

  const [answers, setAnswers] = useState({});

  const [submitted, setSubmitted] =
    useState(false);

  const [loading, setLoading] = useState(false);

  // -----------------------------
  // GENERATE QUIZ
  // -----------------------------
  const generateQuiz = async () => {
    setLoading(true);

    setSubmitted(false);

    setAnswers({});

    try {
      const response = await axios.post(
        "https://localhost:7242/api/quiz/generate",
        {
          subject,
          topic,
          difficulty,
          numQuestions,
        }
      );

      let text = response.data;

      // If backend returns string
      if (typeof text === "string") {
        text = JSON.parse(text);
      }

      setMcqs(text);

    } catch (error) {
      console.error(
        "Error generating quiz:",
        error
      );

      alert("Failed to generate quiz");
    }

    setLoading(false);
  };

  // -----------------------------
  // HANDLE ANSWER
  // -----------------------------
  const handleAnswer = (qIndex, option) => {
    setAnswers({
      ...answers,
      [qIndex]: option,
    });
  };

  // -----------------------------
  // SUBMIT QUIZ
  // -----------------------------
  const submitQuiz = () => {
    setSubmitted(true);
  };

  // -----------------------------
  // CALCULATE SCORE
  // -----------------------------
  const score = mcqs.reduce(
    (total, mcq, index) => {
      return answers[index] === mcq.answer
        ? total + 1
        : total;
    },
    0
  );

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>📘 MCQ Quiz Generator</h1>

      {/* SETTINGS */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          marginBottom: "30px",
          borderRadius: "10px",
        }}
      >
        <h2>⚙️ Quiz Settings</h2>

        {/* SUBJECT */}
        <div>
          <label>Subject:</label>

          <br />

          <select
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);

              setTopic(
                SUBJECT_TOPICS[e.target.value][0]
              );
            }}
          >
            {Object.keys(SUBJECT_TOPICS).map(
              (sub) => (
                <option key={sub}>
                  {sub}
                </option>
              )
            )}
          </select>
        </div>

        <br />

        {/* TOPIC */}
        <div>
          <label>Topic:</label>

          <br />

          <select
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
          >
            {SUBJECT_TOPICS[subject].map(
              (t) => (
                <option key={t}>
                  {t}
                </option>
              )
            )}
          </select>
        </div>

        <br />

        {/* DIFFICULTY */}
        <div>
          <label>Difficulty:</label>

          <br />

          <select
            value={difficulty}
            onChange={(e) =>
              setDifficulty(e.target.value)
            }
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <br />

        {/* NUMBER OF QUESTIONS */}
        <div>
          <label>
            Number of Questions:
          </label>

          <br />

          <input
            type="number"
            min="1"
            max="50"
            value={numQuestions}
            onChange={(e) =>
              setNumQuestions(
                Number(e.target.value)
              )
            }
          />
        </div>

        <br />

        <button onClick={generateQuiz}>
          🚀 Generate Quiz
        </button>
      </div>

      {/* LOADING */}
      {loading && <h3>Generating Quiz...</h3>}

      {/* QUIZ */}
      {mcqs.length > 0 && !submitted && (
        <div>
          <h2>📝 Quiz</h2>

          {mcqs.map((mcq, index) => (
            <div
              key={index}
              style={{
                marginBottom: "25px",
                borderBottom:
                  "1px solid #ddd",
                paddingBottom: "20px",
              }}
            >
              <h3>
                Q{index + 1}.{" "}
                {mcq.question}
              </h3>

              {mcq.options.map(
                (option, i) => (
                  <div key={i}>
                    <label>
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        checked={
                          answers[index] ===
                          option
                        }
                        onChange={() =>
                          handleAnswer(
                            index,
                            option
                          )
                        }
                      />

                      {option}
                    </label>
                  </div>
                )
              )}
            </div>
          ))}

          <button onClick={submitQuiz}>
            🧮 Submit Quiz
          </button>
        </div>
      )}

      {/* RESULT */}
      {submitted && (
        <div>
          <h2>📊 Quiz Result</h2>

          <h3>
            Your Score: {score} /{" "}
            {mcqs.length}
          </h3>

          <hr />

          <h2>✅ Correct Answers</h2>

          {mcqs.map((mcq, index) => (
            <div key={index}>
              <p>
                <strong>
                  Q{index + 1}.{" "}
                  {mcq.question}
                </strong>
              </p>

              <p>
                Your Answer:{" "}
                {answers[index] || "Not Answered"}
              </p>

              <p>
                Correct Answer:{" "}
                {mcq.answer}
              </p>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
