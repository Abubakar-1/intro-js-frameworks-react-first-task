import ProfileCard from "./components/ProfileCard";
import "./App.css";

import myPic from "./assets/images/Sadiq.jpg";

function App() {
  return (
    <div className="App">
      <ProfileCard
        name="Abubakar Usman"
        image={myPic}
        description="A passionate software developer with a love for creating innovative solutions."
      />
    </div>
  );
}

export default App;
