import React from "react";
import { UserProvider } from "./context/UserContext.jsx";
import { UsersPage } from "./pages/UsersPage.jsx";

function App() {
  return (
    <UserProvider>
      <UsersPage />
    </UserProvider>
  );
}

export default App;