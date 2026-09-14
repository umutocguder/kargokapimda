/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { createApp } from './app.js';

const PORT = process.env.PORT || 3001;
const { server } = createApp();

server.listen(PORT, () => {
  console.log(`[Kargo Kapımda API] Server listening on http://localhost:${PORT}`);
});
