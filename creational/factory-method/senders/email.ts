import { Notification } from "../interface/notification";

export default class Email implements Notification {
    send(message: string): void {
        console.log(`Send email message: ${message}`)
    }
}