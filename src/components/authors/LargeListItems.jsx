export const LargeAuthorListItems = ({ authors }) => {
  const { name, age, country, books } = authors;
  return (
    <p>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Country: {country}</p>
      <h2>Books</h2>
      <ul>
        {books.map((book) => (
          <li key={book}>{book}</li>
        ))}
      </ul>
    </p>
  );
};
