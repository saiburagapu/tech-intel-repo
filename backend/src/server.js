import { createApp } from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 4001;
const app = createApp();

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
