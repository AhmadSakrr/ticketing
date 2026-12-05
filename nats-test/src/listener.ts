import nats, { Message } from "node-nats-streaming";
import { randomBytes } from "crypto";
import { TicketCreatedListener } from "./events/ticket-created-listener";

console.clear();

const stan = nats.connect("ticketing", randomBytes(4).toString("hex"), {
  url: "http://localhost:4222",
});

stan.on("connect", () => {
  console.log("Listener connected to NATS");

  stan.on("close", () => {
    console.log("NATS connection closed!");
    process.exit();
  });

  //   const options = stan
  //     .subscriptionOptions()
  //     .setManualAckMode(true) // Enable manual acknowledgment of messages
  //     .setDeliverAllAvailable() // Deliver all available messages, including those sent before the subscription was created
  //     .setDurableName("accounting-service"); // Set a durable name for the subscription to maintain state across restarts

  //   const subscription = stan.subscribe(
  //     "ticket:created",
  //     "queue-group-name", // Specify a queue group name for load balancing
  //     options,
  //   );

  //   subscription.on("message", (msg: Message) => {
  //     const data = msg.getData();

  //     if (typeof data === "string") {
  //       console.log(`Received event #${msg.getSequence()}, with data: ${data}`);
  //     }

  //     msg.ack();
  //   });
  new TicketCreatedListener(stan).listen();
});

process.on("SIGINT", () => stan.close());
process.on("SIGTERM", () => stan.close());
