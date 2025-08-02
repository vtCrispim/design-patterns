import WhatsappFactory from "./factories/whatsapp"
import SMSFactory from "./factories/sms";
import EmailFactory from "./factories/email";

const email = new EmailFactory().createSender()
const sms = new SMSFactory().createSender()
const whastapp = new WhatsappFactory().createSender()

email.send(`sent by email`)
sms.send(`sent by sms`)
whastapp.send(`sent by whatsapp`)