import { createZapServer, zapEvent } from "@zap-socket/server";
import { z } from "zod";

const events = {
  msg: zapEvent({
    input: z.string(),
    process: (i) => i.toUpperCase()
  })
};

export type Events = typeof events;

const server = createZapServer<Events>({
  port: 8000,
  events
}, () => {
  console.log('server online on port: 8000');
})
