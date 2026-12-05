import {
  Subjects,
  Publisher,
  ExpirationCompleteEvent,
} from "@asktickets/common";

export class ExpirationCompletePublisher extends Publisher<ExpirationCompleteEvent> {
  subject: Subjects.ExpirationComplete = Subjects.ExpirationComplete;
}
