import { Notification } from "../interface/notification";
import Sender from "../interface/sender";
import SMS from "../senders/sms";

export default class SMSFactory implements Sender {
    createSender(): Notification {
        return new SMS()
    }
}