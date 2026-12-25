import { config as loadDotenv } from "dotenv";

// Same as `import "dotenv/config"`, minus the status line that dotenv 17+
// prints to stdout by default.
loadDotenv({ quiet: true });
