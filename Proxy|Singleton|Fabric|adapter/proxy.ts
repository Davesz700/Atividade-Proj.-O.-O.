import { Notification } from "./notif"
import { send } from "./notif"
import { Email } from "./email.ts"
import { Sms } from "./sms.ts"
import { Push } from "./push.ts"
export class notifcationProxy implements send{ 
    private base? : Email | Sms | Push 
    constructor()
    {
        
    }
    public sendEmail(message: string, destiny: string): void
    {
        console.log("Enviando email via proxy.")
        if(this.base instanceof Email == false)
            this.base = Email.createEmail("Meu app",destiny,message)
        else
        {
            this.base.message = message
            this.base.serverDestiny = destiny
        }
        this.send
    }
    public sendSms(message: string, destiny: string): void
    {
        if(this.base instanceof Sms == false)
            this.base = this.base = Sms.createSms("Meu app",destiny,message)
        else
        {
            this.base.message = message
            this.base.serverDestiny = destiny
        }
        console.log("Enviando Sms via proxy.")
        
        this.send
    }
    public sendPush(message: string, destiny: string): void
    {
        if(this.base instanceof Push == false)
            this.base = Push.createPush("Meu app",destiny,message)
        else
        {
            this.base.message = message
            this.base.serverDestiny = destiny
        }
        console.log("Enviando Push via proxy.")
        
        this.send
    }
    send(message: string, destiny: string ): void
    {
        this.base?.send()
    }

}