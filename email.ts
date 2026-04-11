import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

export class Email extends Notification implements send
{

    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    public static createEmail(appName: string, destiny: string, message: string): Email{
        return new Email(appName, destiny, message)   
    }
    send(): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte email: ${this.message} para ${this.serverDestiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getEmailResendTry()) this.send();
        }
    }
}