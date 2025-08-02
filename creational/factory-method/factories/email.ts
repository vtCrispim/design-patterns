import { Notification } from "../interface/notification";
import Sender from "../interface/sender";
import Email from "../senders/email";

export default class EmailFactory implements Sender {
    createSender(): Notification {
        return new Email()
    }
}