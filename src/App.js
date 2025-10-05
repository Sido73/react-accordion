import React, { useState } from 'react';
import questions from './data';
import SingleQuestion from './Question';
import './App.css';

function App() {
  const [questionList, setQuestionList] = useState(questions);

  return (
    <main>
      <div className="container">
        <h3>Питання та відповіді</h3>
        <section className="info">
          {questionList.map((question) => (
            <SingleQuestion
              key={question.id}
              title={question.title}
              info={question.info}
            />
          ))}
        </section>
      </div>
    </main>
  );
}

export default App;