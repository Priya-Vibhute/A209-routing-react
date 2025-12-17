import React, { useEffect, useState } from 'react'

function Quotes() {
  const [quotes, setQuotes] = useState(null);

  const getQuotes = () => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => setQuotes(data["quotes"]));
  };

  // fetchByAuthor("Abdul Kalam")
  const fetchByAuthor = (author) => {

   const newQuotes= quotes.filter((q)=>q.author==author)
   setQuotes(newQuotes)

  };

  useEffect(() => {
    getQuotes();
  }, []);

  return (
    <div class="accordion-item">
      <h2 class="accordion-header" id="headingOne">
        <button
          class="accordion-button"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#collapseOne"
          aria-expanded="true"
          aria-controls="collapseOne"
        >
          Accordion Item #1
        </button>
      </h2>
      <div
        id="collapseOne"
        class="accordion-collapse collapse show"
        aria-labelledby="headingOne"
        data-bs-parent="#accordionExample"
      >
        <div class="accordion-body">
          <button className="btn btn-primary m-3" onClick={()=>fetchByAuthor('Abdul Kalam')}>Abdul Kalam</button>
          <button className="btn btn-primary m-3" onClick={()=>fetchByAuthor('Rumi')}>Rumi</button>
          <button className="btn btn-primary m-3" onClick={()=>fetchByAuthor('Bill Gates')}>Bill Gates</button>
          <button className="btn btn-primary m-3" onClick={()=>getQuotes()}>All</button>

          <table class="table">
            <thead>
              <tr>
                <th scope="col">id</th>
                <th scope="col">quote</th>
                <th scope="col">author</th>
              </tr>
            </thead>
            <tbody>
              {quotes &&
                quotes.map((q) => (
                  <tr>
                    <th scope="row">{q.id}</th>
                    <td>{q.quote}</td>
                    <td>{q.author}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Quotes