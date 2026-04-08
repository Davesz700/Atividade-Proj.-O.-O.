import {Notification} from './notif.ts'
import {send} from './notif.ts'
import { GlobalInfo } from './singleton.ts'

class Sms extends Notification implements send
{
    globalInfo: GlobalInfo = GlobalInfo.getInstance()
    send(message: string, destiny: string): void {
        let tries: number = 0
        try{
            console.log(`Enviando o seguinte sms: ${message} para ${destiny}`)
            tries++;
        }
        catch{
            if(tries < this.globalInfo.getSmsResendTry()) this.send(message, destiny);
        }
    }
}