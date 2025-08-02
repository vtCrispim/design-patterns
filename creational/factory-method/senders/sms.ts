import { Notification } from "../interface/notification";

export default class SMS implements Notification {
    send(message: string): void {
        console.log(`Send SMS message: ${message}`)
    }
}