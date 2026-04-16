import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

export class Sms extends Notification implements send
{
    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    public static createSms(appName: string, destiny: string, message: string): Sms{
        return new Sms(appName, destiny, message)
    }
    send(): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte sms: ${this.message} para ${this.serverDestiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getSmsResendTry()) this.send();
        }
    }
}