export const RegularList = ({
  items,
  sourceName,
  ItemComponent: ItemComponent,
}) => {
  return (
    <>
      {items.map((item, index) => (
        <ItemComponent key={index} {...{ [sourceName]: item }} />
        // <ItemComponent key={index} authors={item} />
      ))}
    </>
  );
};
