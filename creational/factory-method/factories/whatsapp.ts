import { Notification } from "../interface/notification";
import Sender from "../interface/sender";
import Whatsapp from "../senders/whatsapp";


export default class WhatsappFactory implements Sender {
    createSender(): Notification {
        return new Whatsapp()
    }
}