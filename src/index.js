import { app } from '#src/app';
import { config } from '#config/env';
import { initDB } from '#init/db-init';

initDB();

app.listen(config.PORT, () => {
  console.log(`🚀 Server running at http://localhost:${config.PORT}`);
});
