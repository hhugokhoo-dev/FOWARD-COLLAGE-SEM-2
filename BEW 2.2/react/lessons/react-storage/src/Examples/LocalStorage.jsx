const LocalStorage = () => {
  const fruitArray = ["apple", "orange", "banana"];
  //set itrm in local storage
  localStorage.setItem("username", "JohnDoe");
  localStorage.setItem("age", 55);
  localStorage.setItem("isMalaysian", true); //boolean

  localStorage.setItem("fruits", JSON.stringify(fruitArray));

  //Try to get a non-existent item
  const nonExistentItem = localStorage.getItem("nonExistentKey");

  localStorage.removeItem("username");
  localStorage.clear();

  //Get item from local storage
  const username = localStorage.getItem("username"); //always be a string
  const age = localStorage.getItem("age"); //string
  const isMalaysian = localStorage.getItem("isMalaysian"); //string

  const storedFruits = localStorage.getItem("fruits"); //JSON string
  console.log(storedFruits);

  const convertedIntoArratFruits = JSON.parse(storedFruits);
  console.log(convertedIntoArratFruits);

  if (username == null) {
    //Logic goes here if user is not logged in
  }
  console.log(age + 30);
  console.log(typeof isMalaysian);
  ////////////know the data type of the value
  return (
    <div>
      <p>Username: {username}</p>
      <p>Age:{age}</p>
      <p>Are they Malaysian?:{isMalaysian}</p>
      <p>Non Existent Item : {typeof nonExistentItem}</p>

      <ul>
        {convertedIntoArratFruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default LocalStorage;
