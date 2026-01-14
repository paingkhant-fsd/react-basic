const Greeting = ({ name, age }) => {

  return (
    <>
      <h1>Hello {name}</h1>
      {age && <p>Your age is {age}</p>}
    </>
  );
};

export default Greeting;
