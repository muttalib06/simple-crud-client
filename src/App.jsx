import { Suspense } from "react";
import "./App.css";
import Users from "./components/Users";

const userPromise = fetch("http://localhost:3000/users").then((res) =>
  res.json()
);

function App() {
  return (
    <>
      <h1>Simple Crud</h1>
      <Suspense fallback={<h3>loading...</h3>}>
        <Users userPromise={userPromise}></Users>
      </Suspense>
    </>
  );
}

export default App;
