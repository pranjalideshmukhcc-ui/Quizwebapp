import { useState, useRef } from 'react';
import './Quiz.css';
import { data } from '../../assets/data';

const Quiz = () => {

  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [result, setResult] = useState(false);
  let [score, setScore] = useState(0);

  let Option1 = useRef(null);
  let Option2 = useRef(null);
  let Option3 = useRef(null);
  let Option4 = useRef(null);

  let option_array = [Option1, Option2, Option3, Option4];

  const checkAns = (e, ans) => {
    if (lock === false) {

      if (question.ans === ans) {
        setScore(score + 1);
        e.target.classList.add("correct");
        setLock(true);
      }
      else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
        setLock(true);
      }
    }
  }

  const nextQuestion = () => {

    if (index === data.length - 1) {
      setResult(true);
      return 0;
    }

    option_array.forEach((option) => {
      option.current.classList.remove("wrong");
      option.current.classList.remove("correct");
    });

    setIndex(index + 1);
    setQuestion(data[index + 1]);
    setLock(false);
  }

  const reset = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);

    option_array.forEach((option) => {
      if (option.current) {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
      }
    });
  }

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />

      {!result ? (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>

          <ul>
            <li ref={Option1} onClick={(e) => { checkAns(e, 1) }}>
              {question.option1}
            </li>

            <li ref={Option2} onClick={(e) => { checkAns(e, 2) }}>
              {question.option2}
            </li>

            <li ref={Option3} onClick={(e) => { checkAns(e, 3) }}>
              {question.option3}
            </li>

            <li ref={Option4} onClick={(e) => { checkAns(e, 4) }}>
              {question.option4}
            </li>
          </ul>

          <button onClick={nextQuestion}>Next</button>

          <div className='Index'>
            {index + 1} of {data.length} Questions
          </div>
        </>
      ) : (
        <>
          <h2>
            You Scored {score} out of {data.length}
          </h2>

          <button onClick={reset}>Reset</button>
        </>
      )}
    </div>
  );
};

export default Quiz;