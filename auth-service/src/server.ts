import app from "./app.js";
import {env} from "./config/env.js"

app.listen(env.port, () => {
  console.log(`🚀 Auth Service ejecutándose en http://localhost:${env.port}`);
});