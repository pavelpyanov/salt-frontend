import NxWelcome from "./nx-welcome";
import { SaltFrontendSharedUi } from "@salt-frontend/shared-ui";

export function App() {
  return (
    <div>
      <NxWelcome title="calculator" />
      <SaltFrontendSharedUi />
    </div>
  );
}

export default App;
