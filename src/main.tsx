import { redirectToConsole } from "./lib/platformRedirect";

// Redirect before mounting the app or starting any authentication/data requests.
redirectToConsole(window.location);
