import fs from "fs";
import { Kafka } from "kafkajs";

export const kafka = new Kafka({
  clientId: "test",
  brokers: [process.env.KAFKA_BROKER!],

  ssl: {
    ca: [fs.readFileSync("./certs/ca.pem", "utf-8")],
  },

  sasl: {
    mechanism: "plain",
    username: process.env.KAFKA_API_KEY!,
    password: process.env.KAFKA_API_SECRET!,
  },
});

