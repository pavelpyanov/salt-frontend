import * as React from "react";
import NxWelcome from "./nx-welcome";
import { Link, Route, Routes } from "react-router-dom";

import { SaltFrontendSharedUi } from "@salt-frontend/shared-ui";

const Calculator = React.lazy(() => import("calculator/Module"));

export function App() {
  return (
    <React.Suspense fallback={null}>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/calculator">Calculator</Link>
        </li>
      </ul>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NxWelcome title="host" />
              <SaltFrontendSharedUi />
            </>
          }
        />
        <Route path="/calculator" element={<Calculator />} />
      </Routes>
    </React.Suspense>
  );
}

export default App;
