export const SmallAuthorListItems = ({ authors }) => {
  const { name, age } = authors;
  return (
    <p>
      Name: {name}, Age:{age}
    </p>
  );
};
