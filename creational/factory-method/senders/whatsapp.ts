import { Notification } from "../interface/notification";

export default class Whatsapp implements Notification {
    send(message: string): void {
        console.log(`Send Whatsapp message: ${message}`)
    }
}