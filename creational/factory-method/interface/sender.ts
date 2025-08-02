import { Notification } from "../interface/notification";

export default interface Sender {
    createSender(): Notification
}
