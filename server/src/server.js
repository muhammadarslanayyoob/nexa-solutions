import { config } from './config/index.js';
import { createApp } from './app.js';

const app = createApp();

app.listen(config.port, () => {
  console.log(`NEXA API (${config.nodeEnv}) listening on http://localhost:${config.port}`);
});